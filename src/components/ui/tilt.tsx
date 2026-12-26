"use client";

import type { PointerEvent, ReactNode } from "react";

// A 3D stage that leans towards the mouse. Touch screens keep the resting angle.
const rest = "rotateX(6deg) rotateY(-12deg)";

export function Tilt({ children }: { children: ReactNode }) {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    const stage = event.currentTarget.firstElementChild as HTMLElement;
    stage.style.transform = `rotateX(${-y * 16}deg) rotateY(${x * 20}deg)`;
  }

  function leave(event: PointerEvent<HTMLDivElement>) {
    (event.currentTarget.firstElementChild as HTMLElement).style.transform = rest;
  }

  return (
    <div onPointerMove={move} onPointerLeave={leave} className="py-8 [perspective:1000px]">
      <div style={{ transform: rest }} className="relative transition-transform duration-200 ease-out [transform-style:preserve-3d]">
        {children}
      </div>
    </div>
  );
}
