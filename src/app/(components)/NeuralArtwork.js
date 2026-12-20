"use client";

import Image from "next/image";

export default function NeuralArtwork() {
  function handlePointerMove(event) {
    if (event.pointerType === "touch") return;
    const frame = event.currentTarget;
    const bounds = frame.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    frame.style.setProperty("--art-x", `${x * 18}px`);
    frame.style.setProperty("--art-y", `${y * 18}px`);
  }

  function resetPointer(event) {
    event.currentTarget.style.setProperty("--art-x", "0px");
    event.currentTarget.style.setProperty("--art-y", "0px");
  }

  return (
    <div
      className="neural-artwork"
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="neural-image">
        <Image
          src="/assets/neural-field.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 760px) 100vw, 48vw"
          className="object-cover"
        />
      </div>
      <div className="neural-halo" />
      <div className="neural-orbit orbit-outer" />
      <div className="neural-orbit orbit-inner" />
    </div>
  );
}
