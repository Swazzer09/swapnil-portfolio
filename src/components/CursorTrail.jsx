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
    
    // Target mouse/touch position and smoothed lerp position
    let targetMouse = { x: -100, y: -100 };
    let smoothMouse = { x: -100, y: -100, lastX: -100, lastY: -100 };
    
    const MAX_POINTS = 38; // Soft, smooth trailing length

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Desktop Mouse Event
    const handleMouseMove = (e) => {
      targetMouse.x = e.clientX;
      targetMouse.y = e.clientY;
    };

    // Mobile Touch Start Event
    const handleTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        const touchX = e.touches[0].clientX;
        const touchY = e.touches[0].clientY;
        targetMouse.x = touchX;
        targetMouse.y = touchY;
        smoothMouse.x = touchX;
        smoothMouse.y = touchY;
        smoothMouse.lastX = touchX;
        smoothMouse.lastY = touchY;
      }
    };

    // Mobile Touch Swipe Event
    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        targetMouse.x = e.touches[0].clientX;
        targetMouse.y = e.touches[0].clientY;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth lerp movement for fluid inertia
      const lerpFactor = 0.18;
      smoothMouse.x += (targetMouse.x - smoothMouse.x) * lerpFactor;
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * lerpFactor;

      const dx = smoothMouse.x - smoothMouse.lastX;
      const dy = smoothMouse.y - smoothMouse.lastY;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx);

      smoothMouse.lastX = smoothMouse.x;
      smoothMouse.lastY = smoothMouse.y;

      // Add smoothed point if moving
      if (speed > 0.1 || history.length > 0) {
        history.unshift({
          x: smoothMouse.x,
          y: smoothMouse.y,
          dx,
          dy,
          speed,
          angle,
          age: 0
        });
        if (history.length > MAX_POINTS) history.pop();
      }

      // Age history points slowly
      for (let i = 0; i < history.length; i++) {
        history[i].age += 0.6;
      }
      history = history.filter(p => p.age < MAX_POINTS);

      // Spawn soft floating cyan sparkles along movement
      if (speed > 1 && Math.random() < 0.6) {
        sparkles.push({
          x: smoothMouse.x + (Math.random() - 0.5) * 12,
          y: smoothMouse.y + (Math.random() - 0.5) * 12,
          vx: -dx * 0.08 + (Math.random() - 0.5) * 0.6,
          vy: -dy * 0.08 + (Math.random() - 0.5) * 0.6 - 0.2,
          size: Math.random() * 2 + 1,
          alpha: 0.8,
          decay: Math.random() * 0.015 + 0.01
        });
      }

      // 1. Draw Softer, Silky Smooth Cyan Ribbon Trail
      if (history.length > 2) {
        ctx.save();
        ctx.shadowBlur = 24;
        ctx.shadowColor = 'rgba(0, 240, 255, 0.7)';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Outer soft glow layer
        ctx.beginPath();
        ctx.moveTo(history[0].x, history[0].y);

        for (let i = 1; i < history.length - 1; i++) {
          const xc = (history[i].x + history[i + 1].x) / 2;
          const yc = (history[i].y + history[i + 1].y) / 2;
          ctx.quadraticCurveTo(history[i].x, history[i].y, xc, yc);
        }

        const grad = ctx.createLinearGradient(
          history[0].x, history[0].y,
          history[history.length - 1].x, history[history.length - 1].y
        );
        grad.addColorStop(0, 'rgba(0, 240, 255, 0.65)');
        grad.addColorStop(0.4, 'rgba(0, 240, 255, 0.35)');
        grad.addColorStop(0.8, 'rgba(0, 240, 255, 0.12)');
        grad.addColorStop(1, 'rgba(0, 240, 255, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 7;
        ctx.stroke();

        // Inner soft white-cyan core line
        ctx.beginPath();
        ctx.moveTo(history[0].x, history[0].y);
        for (let i = 1; i < history.length - 1; i++) {
          const xc = (history[i].x + history[i + 1].x) / 2;
          const yc = (history[i].y + history[i + 1].y) / 2;
          ctx.quadraticCurveTo(history[i].x, history[i].y, xc, yc);
        }
        const coreGrad = ctx.createLinearGradient(
          history[0].x, history[0].y,
          history[history.length - 1].x, history[history.length - 1].y
        );
        coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        coreGrad.addColorStop(0.5, 'rgba(0, 240, 255, 0.4)');
        coreGrad.addColorStop(1, 'rgba(0, 240, 255, 0)');

        ctx.strokeStyle = coreGrad;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.restore();
      }

      // 2. Draw Soft Chevron Accents along motion path
      for (let i = 0; i < history.length; i += 4) {
        const pt = history[i];
        if (!pt || pt.speed < 2) continue;

        const alpha = Math.max(0, (1 - i / history.length) * 0.45);
        const size = Math.max(3, 12 - i * 0.3);

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.angle + Math.PI / 2);

        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(0, 240, 255, 0.5)';
        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
        ctx.lineWidth = 1.5;

        // Soft Chevron V
        ctx.beginPath();
        ctx.moveTo(-size / 2, size / 1.8);
        ctx.lineTo(0, 0);
        ctx.lineTo(size / 2, size / 1.8);
        ctx.stroke();

        ctx.restore();
      }

      // 3. Draw Slow Floating Sparkles
      for (let i = 0; i < sparkles.length; i++) {
        const sp = sparkles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= sp.decay;
        sp.size *= 0.97;

        if (sp.alpha <= 0 || sp.size <= 0.2) {
          sparkles.splice(i, 1);
          i--;
          continue;
        }

        ctx.save();
        ctx.globalAlpha = sp.alpha * 0.7;
        ctx.shadowBlur = 8;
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
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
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
