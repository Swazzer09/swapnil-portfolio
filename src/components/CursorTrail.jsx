import React, { useEffect, useRef } from 'react';

export default function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let history = [];
    let sparkles = [];
    let mouse = { x: -100, y: -100, lastX: -100, lastY: -100, vx: 0, vy: 0 };
    const MAX_POINTS = 24;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const dx = x - (mouse.lastX || x);
      const dy = y - (mouse.lastY || y);
      const speed = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx);

      mouse.vx = dx;
      mouse.vy = dy;
      mouse.x = x;
      mouse.y = y;
      mouse.lastX = x;
      mouse.lastY = y;

      // Append new position to continuous trail history
      history.unshift({ x, y, dx, dy, speed, angle, age: 0 });
      if (history.length > MAX_POINTS) history.pop();

      // Spawn swift glowing sparkles along the movement line
      if (speed > 2) {
        for (let i = 0; i < 2; i++) {
          sparkles.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y + (Math.random() - 0.5) * 10,
            vx: -dx * 0.15 + (Math.random() - 0.5) * 1.2,
            vy: -dy * 0.15 + (Math.random() - 0.5) * 1.2,
            size: Math.random() * 2.5 + 1.5,
            alpha: 1,
            decay: Math.random() * 0.04 + 0.03
          });
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Age history points
      for (let i = 0; i < history.length; i++) {
        history[i].age += 1;
      }

      // Remove expired points
      history = history.filter(p => p.age < MAX_POINTS);

      // 1. Draw Smooth Glowing Swift Ribbon Trail
      if (history.length > 2) {
        ctx.save();
        ctx.shadowBlur = 18;
        ctx.shadowColor = '#00F0FF';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Draw multiple glowing layers for depth
        for (let layer = 0; layer < 2; layer++) {
          const isOuter = layer === 0;
          ctx.beginPath();
          ctx.moveTo(history[0].x, history[0].y);

          for (let i = 1; i < history.length - 1; i++) {
            const xc = (history[i].x + history[i + 1].x) / 2;
            const yc = (history[i].y + history[i + 1].y) / 2;
            ctx.quadraticCurveTo(history[i].x, history[i].y, xc, yc);
          }

          // Create smooth fading gradient along the path
          const grad = ctx.createLinearGradient(
            history[0].x, history[0].y,
            history[history.length - 1].x, history[history.length - 1].y
          );
          grad.addColorStop(0, isOuter ? 'rgba(0, 240, 255, 0.9)' : 'rgba(255, 255, 255, 1)');
          grad.addColorStop(0.5, isOuter ? 'rgba(0, 240, 255, 0.4)' : 'rgba(0, 240, 255, 0.7)');
          grad.addColorStop(1, 'rgba(0, 240, 255, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = isOuter ? 6 : 2;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Draw Swift Chevron / Motion Arrow Accents along the trajectory
      for (let i = 0; i < history.length; i += 3) {
        const pt = history[i];
        if (!pt || pt.speed < 4) continue;

        const alpha = Math.max(0, 1 - i / history.length);
        const size = Math.max(4, 14 - i * 0.5);

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.angle + Math.PI / 2); // Point forward along movement

        ctx.shadowBlur = 15;
        ctx.shadowColor = '#00F0FF';
        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha * 0.85})`;
        ctx.lineWidth = 2;
        ctx.fillStyle = `rgba(0, 240, 255, ${alpha * 0.2})`;

        // Chevron V shape
        ctx.beginPath();
        ctx.moveTo(-size / 1.8, size / 1.5);
        ctx.lineTo(0, 0);
        ctx.lineTo(size / 1.8, size / 1.5);
        ctx.stroke();

        ctx.restore();
      }

      // 3. Draw Swift Sparkle Dust
      for (let i = 0; i < sparkles.length; i++) {
        const sp = sparkles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= sp.decay;
        sp.size *= 0.95;

        if (sp.alpha <= 0 || sp.size <= 0.2) {
          sparkles.splice(i, 1);
          i--;
          continue;
        }

        ctx.save();
        ctx.globalAlpha = sp.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00F0FF';
        ctx.fillStyle = '#00F0FF';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, Math.max(0, sp.size), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
    />
  );
}
