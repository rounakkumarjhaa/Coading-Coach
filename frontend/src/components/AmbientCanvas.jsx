import React, { useEffect, useRef } from "react";

const SYMBOLS = ["{ }", "=>", "O(1)", "DP", "AC ✓", "</>", "++", "∑"];

export function AmbientCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId = 0;
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const handleMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const handleLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);

    const nodes = Array.from({ length: 34 }).map((_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * (prefersReduced ? 0 : 0.38),
      vy: (Math.random() - 0.5) * (prefersReduced ? 0 : 0.38),
      r: 1.4 + Math.random() * 1.9,
      symbol: i % 4 === 0 ? SYMBOLS[i % SYMBOLS.length] : null,
      // Authentic LeetCode green (#2cbb5d & #39d353) with subtle indigo depth
      hue: i % 3 === 0 ? "57, 211, 83" : i % 3 === 1 ? "44, 187, 93" : "129, 140, 248"
    }));

    const draw = () => {
      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Node-to-node constellation links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * (isDark ? 0.14 : 0.11);
            ctx.strokeStyle = `rgba(44, 187, 93, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Interactive LeetCode-green magnetic lines to cursor
      if (pointer.x > -1000) {
        for (const n of nodes) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 190) {
            const alpha = (1 - dist / 190) * (isDark ? 0.34 : 0.25);
            ctx.strokeStyle = isDark
              ? `rgba(57, 211, 83, ${alpha})`
              : `rgba(44, 187, 93, ${alpha})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Floating dots & code glyphs
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -50) n.x = canvas.width + 50;
        if (n.x > canvas.width + 50) n.x = -50;
        if (n.y < -50) n.y = canvas.height + 50;
        if (n.y > canvas.height + 50) n.y = -50;

        if (n.symbol) {
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.fillStyle = isDark
            ? `rgba(${n.hue}, 0.28)`
            : `rgba(${n.hue}, 0.32)`;
          ctx.fillText(n.symbol, n.x, n.y);
        } else {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(${n.hue}, 0.52)`
            : `rgba(${n.hue}, 0.42)`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
      window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-85"
    />
  );
}
