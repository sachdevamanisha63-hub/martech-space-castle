import { useEffect, useRef } from 'react';

export default function CircleCursor({ hoverSelector = 'a, button, [data-cursor-hover]' }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!supportsFinePointer) return;

    const existing = document.getElementById('circle-cursor-root');
    if (existing) existing.remove();

    document.documentElement.classList.add('circle-cursor-active');

    const root = document.createElement('div');
    root.id = 'circle-cursor-root';
    document.body.appendChild(root);
    rootRef.current = root;

    // just the big circle now — the real system cursor arrow is visible
    // and acts as the "dot"; the circle trails behind it
    const circle = document.createElement('div');
    circle.className = 'cc-circle';
    root.appendChild(circle);

    root.classList.add('cc-hidden');

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const circlePos = { x: target.x, y: target.y };

    let raf = null;
    let lastTime = performance.now();
    let hasMoved = false;
    let moveTimer = null;

    // circle eases in slowly and trails behind the real cursor
    const CIRCLE_EASE = 0.014;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        circlePos.x = target.x;
        circlePos.y = target.y;
        root.classList.remove('cc-hidden');
      }

      const speed = Math.hypot(e.movementX || 0, e.movementY || 0);
      if (speed > 1.5) {
        root.classList.add('cc-moving');
        clearTimeout(moveTimer);
        moveTimer = setTimeout(() => root.classList.remove('cc-moving'), 200);
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const onLeaveWindow = () => root.classList.add('cc-hidden');
    const onEnterWindow = () => hasMoved && root.classList.remove('cc-hidden');
    document.addEventListener('mouseleave', onLeaveWindow);
    document.addEventListener('mouseenter', onEnterWindow);

    const hoverEls = Array.from(document.querySelectorAll(hoverSelector));
    const onEnter = () => root.classList.add('cc-hover');
    const onLeave = () => root.classList.remove('cc-hover');
    hoverEls.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    const loop = (now) => {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;

      const circleT = 1 - Math.pow(1 - CIRCLE_EASE, dt);
      circlePos.x += (target.x - circlePos.x) * circleT;
      circlePos.y += (target.y - circlePos.y) * circleT;

      circle.style.transform = `translate3d(${circlePos.x}px, ${circlePos.y}px, 0)`;

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(moveTimer);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeaveWindow);
      document.removeEventListener('mouseenter', onEnterWindow);
      hoverEls.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
      document.documentElement.classList.remove('circle-cursor-active');
      root.remove();
    };
  }, [hoverSelector]);

  return null;
}