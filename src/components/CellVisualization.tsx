import { useRef, useEffect } from 'react';
import { ELECTRODES } from '@/data/metals';

interface Props {
  anodeKey: string;
  cathodeKey: string;
  anodeConcentration: number;
  cathodeConcentration: number;
  voltage: number;
  isRunning: boolean;
}

interface Ion {
  x: number;
  y: number;
  vx: number;
  vy: number;
  type: 'cation' | 'anion';
  cell: 'left' | 'right';
  r: number;
}

interface BridgeIon {
  progress: number;
  speed: number;
  type: 'cation' | 'anion';
}

interface GasBubble {
  x: number;
  y: number;
  vy: number;
  r: number;
  life: number;
  side: 'left' | 'right';
}

export default function CellVisualization({
  anodeKey,
  cathodeKey,
  anodeConcentration,
  cathodeConcentration,
  voltage,
  isRunning,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ionsRef = useRef<Ion[]>([]);
  const bridgeIonsRef = useRef<BridgeIon[]>([]);
  const bubblesRef = useRef<GasBubble[]>([]);
  const animRef = useRef<number>(0);
  const propsRef = useRef({ anodeKey, cathodeKey, anodeConcentration, cathodeConcentration, voltage, isRunning });
  propsRef.current = { anodeKey, cathodeKey, anodeConcentration, cathodeConcentration, voltage, isRunning };

  const W = 760;
  const H = 400;

  const leftCellX = 90;
  const rightCellX = 490;
  const cellW = 170;
  const cellTop = 100;
  const cellBottom = 340;
  const cellH = cellBottom - cellTop;

  useEffect(() => {
    const initIons = () => {
      const ions: Ion[] = [];
      const { anodeConcentration: ac, cathodeConcentration: cc, anodeKey: ak, cathodeKey: ck } = propsRef.current;
      const anode = ELECTRODES[ak];
      const cathode = ELECTRODES[ck];
      const anodeCount = Math.min(35, Math.max(6, Math.round(ac * 18)));
      const cathodeCount = Math.min(35, Math.max(6, Math.round(cc * 18)));
      const anionCount = 14;

      // Anode ions: if ionCharge > 0 → cation (metal), if < 0 → anion (nonmetal)
      const anodeIonType = anode.ionCharge > 0 ? 'cation' : 'anion';
      const cathodeIonType = cathode.ionCharge > 0 ? 'cation' : 'anion';

      for (let i = 0; i < anodeCount; i++) {
        ions.push({
          x: leftCellX + 10 + Math.random() * (cellW - 20),
          y: cellTop + 10 + Math.random() * (cellH - 20),
          vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.5) * 0.8,
          type: anodeIonType, cell: 'left', r: 4,
        });
      }
      for (let i = 0; i < cathodeCount; i++) {
        ions.push({
          x: rightCellX + 10 + Math.random() * (cellW - 20),
          y: cellTop + 10 + Math.random() * (cellH - 20),
          vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.5) * 0.8,
          type: cathodeIonType, cell: 'right', r: 4,
        });
      }
      for (let i = 0; i < anionCount; i++) {
        const inLeft = i < 7;
        ions.push({
          x: (inLeft ? leftCellX : rightCellX) + 10 + Math.random() * (cellW - 20),
          y: cellTop + 10 + Math.random() * (cellH - 20),
          vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.5) * 0.8,
          type: 'anion', cell: inLeft ? 'left' : 'right', r: 4,
        });
      }
      ionsRef.current = ions;

      bridgeIonsRef.current = Array.from({ length: 10 }, (_, i) => ({
        progress: i / 10, speed: 0.002, type: i % 2 === 0 ? 'cation' : 'anion',
      }));
    };
    initIons();
  }, [anodeConcentration, cathodeConcentration, anodeKey, cathodeKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dashOffset = 0;
    let frame = 0;

    const draw = () => {
      frame++;
      const { anodeKey: ak, cathodeKey: ck, voltage: v, isRunning: running } = propsRef.current;
      const anode = ELECTRODES[ak];
      const cathode = ELECTRODES[ck];
      const speed = running ? Math.max(0.3, Math.abs(v) * 1.5) : 0;
      const flowDir = v >= 0 ? 1 : -1;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#080e1a';
      ctx.fillRect(0, 0, W, H);

      const drawCell = (x: number, label: string, electrode: typeof anode, conc: number, isAnode: boolean) => {
        ctx.strokeStyle = 'rgba(0, 212, 170, 0.3)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, cellTop - 10);
        ctx.lineTo(x, cellBottom + 5);
        ctx.lineTo(x + cellW, cellBottom + 5);
        ctx.lineTo(x + cellW, cellTop - 10);
        ctx.stroke();

        const grad = ctx.createLinearGradient(0, cellTop, 0, cellBottom);
        grad.addColorStop(0, 'rgba(20, 40, 70, 0.6)');
        grad.addColorStop(1, 'rgba(15, 30, 55, 0.8)');
        ctx.fillStyle = grad;
        ctx.fillRect(x + 2, cellTop, cellW - 4, cellH);

        ctx.fillStyle = 'rgba(0, 212, 170, 0.5)';
        ctx.font = '11px JetBrains Mono';
        ctx.textAlign = 'center';
        ctx.fillText(`${electrode.ionSymbol} ${conc.toFixed(2)}M`, x + cellW / 2, cellBottom + 25);

        const electrodeX = x + cellW / 2 - 8;
        const electrodeH = cellH - 40;
        const electrodeY = cellTop + 20;

        if (electrode.type === 'metal') {
          ctx.fillStyle = electrode.color;
          ctx.fillRect(electrodeX, electrodeY, 16, electrodeH);
          ctx.fillStyle = 'rgba(255,255,255,0.2)';
          ctx.fillRect(electrodeX + 2, electrodeY, 3, electrodeH);
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 13px Inter';
          ctx.fillText(electrode.symbol, electrodeX + 8, electrodeY + electrodeH / 2 + 5);
        } else {
          // Gas or nonmetal: Pt inert electrode
          ctx.fillStyle = '#9ca3af';
          ctx.fillRect(electrodeX, electrodeY, 16, electrodeH);
          ctx.fillStyle = 'rgba(255,255,255,0.15)';
          ctx.fillRect(electrodeX + 2, electrodeY, 3, electrodeH);
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 10px Inter';
          ctx.fillText('Pt', electrodeX + 8, electrodeY + electrodeH / 2 + 3);

          if (electrode.type === 'gas') {
            ctx.strokeStyle = electrode.color;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(electrodeX + 8, cellBottom - 5);
            ctx.lineTo(electrodeX + 8, cellBottom + 15);
            ctx.stroke();
            ctx.fillStyle = electrode.color;
            ctx.font = 'bold 11px Inter';
            ctx.fillText(electrode.symbol, electrodeX + 8, cellBottom + 30);
          } else {
            // nonmetal solid (I2, S) - deposit on Pt
            ctx.fillStyle = electrode.color;
            ctx.fillRect(electrodeX - 2, electrodeY + electrodeH - 10, 20, 8);
            ctx.fillStyle = electrode.color;
            ctx.font = 'bold 10px Inter';
            ctx.fillText(electrode.symbol, electrodeX + 8, cellBottom + 30);
          }
        }

        ctx.fillStyle = isAnode ? '#f59e0b' : '#00d4aa';
        ctx.font = 'bold 14px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(label, x + cellW / 2, cellTop - 18);
        ctx.font = '11px Inter';
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.fillText(isAnode ? 'ÁNODO (oxidación)' : 'CÁTODO (reducción)', x + cellW / 2, cellTop - 5);
      };

      drawCell(leftCellX, anode.name, anode, propsRef.current.anodeConcentration, true);
      drawCell(rightCellX, cathode.name, cathode, propsRef.current.cathodeConcentration, false);

      // SALT BRIDGE
      const bridgeY = cellTop - 35;
      const leftBridgeX = leftCellX + cellW / 2;
      const rightBridgeX = rightCellX + cellW / 2;
      const bridgeTopY = bridgeY - 25;

      ctx.strokeStyle = 'rgba(0, 212, 170, 0.35)';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(leftBridgeX, bridgeY);
      ctx.lineTo(leftBridgeX, bridgeTopY);
      ctx.lineTo(rightBridgeX, bridgeTopY);
      ctx.lineTo(rightBridgeX, bridgeY);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(0, 212, 170, 0.12)';
      ctx.lineWidth = 6;
      ctx.stroke();

      if (running) {
        bridgeIonsRef.current.forEach((bi) => {
          bi.progress += bi.speed * speed * flowDir;
          if (bi.progress > 1) bi.progress -= 1;
          if (bi.progress < 0) bi.progress += 1;
        });
      }

      bridgeIonsRef.current.forEach((bi) => {
        const t = bi.progress;
        let px: number, py: number;
        if (t < 0.25) {
          const f = t / 0.25;
          px = leftBridgeX; py = bridgeY - f * (bridgeY - bridgeTopY);
        } else if (t < 0.75) {
          const f = (t - 0.25) / 0.5;
          px = leftBridgeX + f * (rightBridgeX - leftBridgeX); py = bridgeTopY;
        } else {
          const f = (t - 0.75) / 0.25;
          px = rightBridgeX; py = bridgeTopY + f * (bridgeY - bridgeTopY);
        }

        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        if (bi.type === 'cation') {
          ctx.fillStyle = '#60a5fa'; ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '7px Inter';
          ctx.fillText('+', px, py + 2.5);
        } else {
          ctx.fillStyle = '#ef4444'; ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '7px Inter';
          ctx.fillText('−', px, py + 2.5);
        }
      });

      ctx.fillStyle = 'rgba(0, 212, 170, 0.6)';
      ctx.font = '10px JetBrains Mono';
      ctx.textAlign = 'center';
      ctx.fillText('Puente salino (KCl)', (leftBridgeX + rightBridgeX) / 2, bridgeTopY - 12);

      // WIRE
      const wireY = 45;
      ctx.strokeStyle = 'rgba(0, 212, 170, 0.5)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(leftBridgeX, cellTop - 10);
      ctx.lineTo(leftBridgeX, wireY);
      ctx.lineTo(325, wireY);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(435, wireY);
      ctx.lineTo(rightBridgeX, wireY);
      ctx.lineTo(rightBridgeX, cellTop - 10);
      ctx.stroke();

      // Voltmeter
      const vmX = 380;
      const vmY = wireY;
      ctx.beginPath();
      ctx.arc(vmX, vmY, 28, 0, Math.PI * 2);
      ctx.fillStyle = '#0f1a2e'; ctx.fill();
      ctx.strokeStyle = 'rgba(0, 212, 170, 0.6)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#00d4aa'; ctx.font = 'bold 11px JetBrains Mono';
      ctx.textAlign = 'center'; ctx.fillText('V', vmX, vmY + 4);
      ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px JetBrains Mono';
      ctx.fillText(`${v.toFixed(2)}V`, vmX, vmY - 35);

      if (running && Math.abs(v) > 0.01) {
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2;
        ctx.setLineDash([8, 12]);
        ctx.lineDashOffset = -dashOffset * flowDir;
        ctx.beginPath();
        ctx.moveTo(leftBridgeX, cellTop - 10);
        ctx.lineTo(leftBridgeX, wireY);
        ctx.lineTo(325, wireY); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(435, wireY);
        ctx.lineTo(rightBridgeX, wireY);
        ctx.lineTo(rightBridgeX, cellTop - 10); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#f59e0b'; ctx.font = 'bold 11px Inter';
        ctx.textAlign = 'center'; ctx.fillText('e⁻', vmX - 30, wireY - 8);
        dashOffset += speed * 3;

        const arrowY = wireY - 15;
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        if (flowDir > 0) {
          ctx.moveTo(360, arrowY); ctx.lineTo(352, arrowY - 5); ctx.lineTo(352, arrowY + 5);
        } else {
          ctx.moveTo(340, arrowY); ctx.lineTo(348, arrowY - 5); ctx.lineTo(348, arrowY + 5);
        }
        ctx.closePath(); ctx.fill();
      }

      // GAS BUBBLES
      if (running && Math.abs(v) > 0.01) {
        if (anode.type === 'gas' && frame % 8 === 0) {
          bubblesRef.current.push({
            x: leftCellX + cellW / 2 + (Math.random() - 0.5) * 20,
            y: cellBottom - 10, vy: -0.5 - Math.random() * 0.5,
            r: 2 + Math.random() * 3, life: 1, side: 'left',
          });
        }
        if (cathode.type === 'gas' && frame % 8 === 0) {
          bubblesRef.current.push({
            x: rightCellX + cellW / 2 + (Math.random() - 0.5) * 20,
            y: cellBottom - 10, vy: -0.5 - Math.random() * 0.5,
            r: 2 + Math.random() * 3, life: 1, side: 'right',
          });
        }
      }

      bubblesRef.current = bubblesRef.current.filter((b) => {
        b.y += b.vy * (running ? 1 : 0.3);
        b.life -= 0.008;
        return b.y > cellTop + 15 && b.life > 0;
      });

      bubblesRef.current.forEach((b) => {
        const electrode = b.side === 'left' ? anode : cathode;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = electrode.color;
        ctx.globalAlpha = b.life * 0.6; ctx.fill();
        ctx.strokeStyle = electrode.color; ctx.lineWidth = 1;
        ctx.globalAlpha = b.life; ctx.stroke();
        ctx.globalAlpha = 1;
      });

      // IONS
      const ions = ionsRef.current;
      ions.forEach((ion) => {
        if (running) {
          ion.x += ion.vx * (0.5 + speed * 0.3);
          ion.y += ion.vy * (0.5 + speed * 0.3);
          ion.vx += (Math.random() - 0.5) * 0.05;
          ion.vy += (Math.random() - 0.5) * 0.05;
          const s = Math.sqrt(ion.vx * ion.vx + ion.vy * ion.vy);
          if (s > 1.2) { ion.vx = (ion.vx / s) * 1.2; ion.vy = (ion.vy / s) * 1.2; }
        }

        const cellX = ion.cell === 'left' ? leftCellX : rightCellX;
        if (ion.x < cellX + 6) { ion.x = cellX + 6; ion.vx = Math.abs(ion.vx); }
        if (ion.x > cellX + cellW - 6) { ion.x = cellX + cellW - 6; ion.vx = -Math.abs(ion.vx); }
        if (ion.y < cellTop + 6) { ion.y = cellTop + 6; ion.vy = Math.abs(ion.vy); }
        if (ion.y > cellBottom - 6) { ion.y = cellBottom - 6; ion.vy = -Math.abs(ion.vy); }

        ctx.beginPath();
        ctx.arc(ion.x, ion.y, ion.r, 0, Math.PI * 2);
        if (ion.type === 'cation') {
          const metal = ion.cell === 'left' ? anode : cathode;
          ctx.fillStyle = metal.ionColor; ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1; ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = '7px Inter';
          ctx.textAlign = 'center'; ctx.fillText('+', ion.x, ion.y + 2.5);
        } else {
          ctx.fillStyle = '#ef4444'; ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1; ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = '7px Inter';
          ctx.fillText('−', ion.x, ion.y + 2.5);
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        style={{ maxWidth: '100%', height: 'auto' }}
      />
    </div>
  );
}
