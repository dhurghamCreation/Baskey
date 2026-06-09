import { useCallback, useEffect, useRef, useState } from "react";

export type BallState = {
  x: number; y: number; vx: number; vy: number;
  radius: number; held: boolean;
};

export function useBasketballPhysics(initial = { x: 300, y: 500 }) {
  const [ball, setBall] = useState<BallState>({
    ...initial, vx: 0, vy: 0, radius: 22, held: true,
  });

  const rafRef = useRef<number | null>(null);
  const gravity = 0.6;
  const airDrag = 0.99;

  const step = useCallback(() => {
    setBall((b) => {
      if (b.held) return b;
      let vx = b.vx * airDrag;
      let vy = b.vy + gravity;
      let x = b.x + vx;
      let y = b.y + vy;

      // Floor bounce
      if (y > 650 - b.radius) {
        y = 650 - b.radius;
        vy = -vy * 0.4;
        vx *= 0.8;
      }
      return { ...b, x, y, vx, vy };
    });
    rafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [step]);

  const shoot = (angleRad: number, power: number) => {
    setBall((b) => {
      const speed = 15 + power * 20;
      return { 
        ...b, 
        vx: Math.cos(angleRad) * speed, 
        vy: Math.sin(angleRad) * speed, 
        held: false 
      };
    });
  };

  const reset = (randomize = false) => {
    setBall({
      x: randomize ? 400 + Math.random() * 600 : initial.x,
      y: randomize ? 400 + Math.random() * 100 : initial.y,
      vx: 0, vy: 0, radius: 22, held: true,
    });
  };

  const setBallPos = useCallback((x: number, y: number) => {
    setBall((b) => (b.held ? { ...b, x, y } : b));
  }, []);

  return { ball, shoot, setBallPos, reset };
}