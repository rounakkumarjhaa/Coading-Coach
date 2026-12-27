import React, { useEffect, useRef } from "react";

const SYMBOLS = ["{ }", "=>", "O(1)", "DP", "</>", "++", "&&", "∑"];

export function AmbientCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    let animId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const nodes = Array.from({ length: 28 }).map((_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.4 + Math.random() * 1.8,
      symbol: i % 3 === 0 ? SYMBOLS[i % SYMBOLS.length] : null,
      hue: i % 2 === 0 ? "52, 211, 153" : "129, 140, 248"
    }));

    const draw = () => {
      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle connecting lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            ctx.strokeStyle = isDark
              ? `rgba(129, 140, 248, ${(1 - dist / 150) * 0.14})`
              : `rgba(16, 185, 129, ${(1 - dist / 150) * 0.12})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Floating dots & subtle code glyphs
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -40) n.x = canvas.width + 40;
        if (n.x > canvas.width + 40) n.x = -40;
        if (n.y < -40) n.y = canvas.height + 40;
        if (n.y > canvas.height + 40) n.y = -40;

        if (n.symbol) {
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.fillStyle = isDark
            ? `rgba(${n.hue}, 0.28)`
            : `rgba(${n.hue}, 0.35)`;
          ctx.fillText(n.symbol, n.x, n.y);
        } else {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(${n.hue}, 0.48)`
            : `rgba(${n.hue}, 0.4)`;
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-80"
    />
  );
}
