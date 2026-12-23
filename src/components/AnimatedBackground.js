/**
 * AnimatedBackground Component — Frozen Ice Crystal & Light/Shadow Matrix
 * ---------------------------------------------------------------------------
 * 60fps HTML5 Canvas combining:
 *  1. Dramatic glacial light beams & deep slate shadow vignettes
 *  2. Rotating 3D-faceted frozen ice crystal shards with specular edges & shadows
 *  3. Futuristic HUD gyroscope rings & scrolling perspective grid
 *  4. Interactive neural constellation + click shockwave ripples
 */
import { useEffect, useRef } from "https://esm.sh/react@18.3.1";
import { html } from "../lib/reactHtml.js";

export function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let frameId;
    let time = 0;

    const pointer = { x: width * 0.5, y: height * 0.4, active: false };
    const shockwaves = [];

    // 1. Floating Faceted Ice Crystal Shards (Light + Shadow)
    const shardCount = Math.min(18, Math.max(10, Math.floor(width / 95)));
    const shards = Array.from({ length: shardCount }, () => {
      const sides = 5 + Math.floor(Math.random() * 2);
      const radius = 26 + Math.random() * 54;
      const offsets = Array.from({ length: sides }, () => 0.65 + Math.random() * 0.45);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.28,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.004,
        radius,
        sides,
        offsets
      };
    });

    // 2. Neural Constellation Nodes
    const nodeCount = Math.min(46, Math.max(22, Math.floor((width * height) / 28000)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: 1.6 + Math.random() * 1.8
    }));

    // 3. Traveling Data Packets
    const packets = Array.from({ length: 12 }, () => ({
      from: Math.floor(Math.random() * nodeCount),
      to: Math.floor(Math.random() * nodeCount),
      t: Math.random(),
      speed: 0.012 + Math.random() * 0.016
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerDown = (e) => {
      if (reducedMotion) return;
      shockwaves.push({ x: e.clientX, y: e.clientY, r: 8, maxR: 240, alpha: 0.65 });
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("mousedown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    const drawLightAndShadowBeams = () => {
      // Deep glacial shadow pockets (top-right & bottom-left) for chiaroscuro contrast
      const sh1 = ctx.createRadialGradient(width * 0.92, height * 0.08, 0, width * 0.92, height * 0.08, width * 0.55);
      sh1.addColorStop(0, "rgba(15, 23, 42, 0.28)");
      sh1.addColorStop(0.55, "rgba(30, 41, 59, 0.12)");
      sh1.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = sh1;
      ctx.fillRect(0, 0, width, height);

      const sh2 = ctx.createRadialGradient(width * 0.08, height * 0.92, 0, width * 0.08, height * 0.92, width * 0.55);
      sh2.addColorStop(0, "rgba(15, 23, 42, 0.26)");
      sh2.addColorStop(0.5, "rgba(30, 58, 138, 0.12)");
      sh2.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = sh2;
      ctx.fillRect(0, 0, width, height);

      // Bright diagonal frozen-light rays cutting across the shadow
      ctx.save();
      ctx.translate(width * 0.5, height * 0.35);
      ctx.rotate(-0.42 + Math.sin(time * 0.25) * 0.03);
      const beamGrad = ctx.createLinearGradient(-width, -140, width, 140);
      beamGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      beamGrad.addColorStop(0.35, "rgba(255, 255, 255, 0.45)");
      beamGrad.addColorStop(0.5, "rgba(186, 230, 253, 0.55)");
      beamGrad.addColorStop(0.7, "rgba(255, 255, 255, 0.25)");
      beamGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = beamGrad;
      ctx.fillRect(-width, -150, width * 2, 260);
      ctx.restore();
    };

    const drawIceShards = () => {
      for (const s of shards) {
        if (!reducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.angle += s.spin;
          if (s.x < -90) s.x = width + 90;
          if (s.x > width + 90) s.x = -90;
          if (s.y < -90) s.y = height + 90;
          if (s.y > height + 90) s.y = -90;
        }

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.angle);

        ctx.beginPath();
        for (let i = 0; i < s.sides; i++) {
          const a = (i / s.sides) * Math.PI * 2;
          const r = s.radius * s.offsets[i];
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();

        // Shadow cast beneath each ice shard
        ctx.shadowColor = "rgba(15, 23, 42, 0.22)";
        ctx.shadowBlur = 18;
        ctx.shadowOffsetX = 6;
        ctx.shadowOffsetY = 10;

        const shardGrad = ctx.createLinearGradient(-s.radius, -s.radius, s.radius, s.radius);
        shardGrad.addColorStop(0, "rgba(255, 255, 255, 0.65)");
        shardGrad.addColorStop(0.55, "rgba(224, 242, 254, 0.34)");
        shardGrad.addColorStop(1, "rgba(148, 163, 184, 0.22)");
        ctx.fillStyle = shardGrad;
        ctx.fill();

        // Crisp frozen specular rim
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }
    };

    const drawHudRings = () => {
      const cx = pointer.active ? width * 0.5 + (pointer.x - width * 0.5) * 0.1 : width * 0.5;
      const cy = pointer.active ? height * 0.44 + (pointer.y - height * 0.44) * 0.1 : height * 0.44;
      const baseR = Math.min(width, height) * 0.26;

      ctx.save();
      ctx.translate(cx, cy);

      ctx.save();
      ctx.rotate(time * 0.2);
      ctx.setLineDash([5, 11]);
      ctx.strokeStyle = "rgba(15, 23, 42, 0.16)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, baseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.rotate(-time * 0.34);
      ctx.strokeStyle = "rgba(37, 99, 235, 0.22)";
      ctx.lineWidth = 1.8;
      for (let k = 0; k < 4; k++) {
        const start = k * (Math.PI / 2) + 0.25;
        ctx.beginPath();
        ctx.arc(0, 0, baseR * 0.76, start, start + 0.9);
        ctx.stroke();
      }
      ctx.restore();

      ctx.restore();
    };

    const draw = () => {
      if (!document.hidden) {
        time += 0.014;
        ctx.clearRect(0, 0, width, height);

        drawLightAndShadowBeams();
        drawIceShards();
        drawHudRings();

        // Neural constellation & pointer gravity
        const maxDist = 145;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          if (!reducedMotion) {
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < 0 || n.x > width) n.vx *= -1;
            if (n.y < 0 || n.y > height) n.vy *= -1;

            if (pointer.active) {
              const dx = pointer.x - n.x;
              const dy = pointer.y - n.y;
              const dist = Math.hypot(dx, dy);
              if (dist < 190 && dist > 1) {
                n.x += (dx / dist) * 0.42;
                n.y += (dy / dist) * 0.42;
              }
            }
          }

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * 0.22;
              ctx.strokeStyle = `rgba(30, 41, 59, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.stroke();
            }
          }

          if (pointer.active) {
            const pDist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
            if (pDist < 180) {
              const alpha = (1 - pDist / 180) * 0.38;
              ctx.strokeStyle = `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1.15;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          }

          ctx.fillStyle = "rgba(30, 41, 59, 0.42)";
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Traveling icy-cyan packets
        if (!reducedMotion) {
          for (const pkt of packets) {
            pkt.t += pkt.speed;
            if (pkt.t >= 1) {
              pkt.t = 0;
              pkt.from = pkt.to;
              pkt.to = Math.floor(Math.random() * nodes.length);
            }
            const a = nodes[pkt.from];
            const b = nodes[pkt.to];
            if (!a || !b) continue;
            const px = a.x + (b.x - a.x) * pkt.t;
            const py = a.y + (b.y - a.y) * pkt.t;
            ctx.fillStyle = "rgba(14, 165, 233, 0.9)";
            ctx.beginPath();
            ctx.arc(px, py, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Click shockwave ripples
        for (let sIdx = shockwaves.length - 1; sIdx >= 0; sIdx--) {
          const sw = shockwaves[sIdx];
          sw.r += 5.5;
          sw.alpha *= 0.94;
          if (sw.r >= sw.maxR || sw.alpha < 0.02) {
            shockwaves.splice(sIdx, 1);
            continue;
          }
          ctx.strokeStyle = `rgba(255, 255, 255, ${sw.alpha.toFixed(3)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        frameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return html`<canvas ref=${canvasRef} className="ambient-canvas" aria-hidden="true"></canvas>`;
}
