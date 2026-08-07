"use client";

import { useEffect, useRef } from "react";
import VanillaTilt, { TiltOptions } from "vanilla-tilt";

type TiltProps = {
  children: React.ReactNode;
  options?: TiltOptions; // ✅ use proper type from vanilla-tilt
  className?: string;
};

// VanillaTilt attaches `vanillaTilt` to the element
interface TiltHTMLElement extends HTMLDivElement {
  vanillaTilt?: {
    destroy: () => void;
  };
}

export default function Tilt({ children, options, className }: TiltProps) {
  const tiltRef = useRef<TiltHTMLElement | null>(null);

  useEffect(() => {
    const tiltNode = tiltRef.current; // ✅ copy ref for stable cleanup

    if (tiltNode) {
      VanillaTilt.init(tiltNode, {
        max: 25,
        speed: 400,
        glare: true,
        "max-glare": 0.5,
        ...options,
      });
    }

    return () => {
      tiltNode?.vanillaTilt?.destroy(); // ✅ safe cleanup
    };
  }, [options]);

  return (
    <div ref={tiltRef} className={className}>
      {children}
    </div>
  );
}
