import { useEffect, useRef, useState, type ImgHTMLAttributes, type ReactNode } from "react";

type TransitionPhase = "visible" | "entering" | "exiting";

type ImageLayer = {
  id: number;
  src: string;
  alt: string;
  phase: TransitionPhase;
};

interface AnimatedImageProps extends Pick<ImgHTMLAttributes<HTMLImageElement>, "width" | "height" | "loading" | "fetchPriority" | "decoding"> {
  src: string;
  alt: string;
  frameClassName?: string;
  imageClassName?: string;
}

export function AnimatedImage({ src, alt, width, height, loading = "lazy", fetchPriority, decoding = "async", frameClassName = "", imageClassName = "" }: AnimatedImageProps) {
  const nextId = useRef(0);
  const current = useRef<ImageLayer>({ id: 0, src, alt, phase: "visible" });
  const [layers, setLayers] = useState<ImageLayer[]>([current.current]);

  useEffect(() => {
    if (current.current.src === src && current.current.alt === alt) return;
    const outgoing = current.current;
    const incoming: ImageLayer = { id: ++nextId.current, src, alt, phase: "entering" };
    current.current = incoming;
    setLayers([{ ...outgoing, phase: "exiting" }, incoming]);
    const timer = window.setTimeout(() => setLayers([{ ...incoming, phase: "visible" }]), 980);
    return () => window.clearTimeout(timer);
  }, [src, alt]);

  return (
    <span className={`animated-image-frame ${frameClassName}`.trim()}>
      {layers.map((layer) => (
        <img
          key={layer.id}
          className={`animated-image-layer ${layer.phase === "visible" ? "" : `is-${layer.phase}`} ${imageClassName}`.trim()}
          src={layer.src}
          alt={layer.phase === "exiting" ? "" : layer.alt}
          aria-hidden={layer.phase === "exiting" ? true : undefined}
          width={width}
          height={height}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding={decoding}
        />
      ))}
    </span>
  );
}

type PanelLayer = {
  id: number;
  transitionKey: string | number;
  children: ReactNode;
  phase: TransitionPhase;
};

interface AnimatedPanelProps {
  transitionKey: string | number;
  className?: string;
  children: ReactNode;
}

export function AnimatedPanel({ transitionKey, className = "", children }: AnimatedPanelProps) {
  const nextId = useRef(0);
  const childrenRef = useRef(children);
  childrenRef.current = children;
  const current = useRef<PanelLayer>({ id: 0, transitionKey, children, phase: "visible" });
  const [layers, setLayers] = useState<PanelLayer[]>([current.current]);

  useEffect(() => {
    if (current.current.transitionKey === transitionKey) return;
    const outgoing = current.current;
    const incoming: PanelLayer = { id: ++nextId.current, transitionKey, children: childrenRef.current, phase: "entering" };
    current.current = incoming;
    setLayers([{ ...outgoing, phase: "exiting" }, incoming]);
    const timer = window.setTimeout(() => setLayers([{ ...incoming, phase: "visible" }]), 820);
    return () => window.clearTimeout(timer);
  }, [transitionKey]);

  return (
    <div className={`animated-panel ${className}`.trim()}>
      {layers.map((layer) => (
        <div key={layer.id} className={`animated-panel-layer ${layer.phase === "visible" ? "" : `is-${layer.phase}`}`.trim()} aria-hidden={layer.phase === "exiting" ? true : undefined}>
          {/* Le panneau affiché suit le contenu actuel (ex. changement de langue) ; seul le panneau sortant garde l’ancien. */}
          {layer.id === current.current.id ? children : layer.children}
        </div>
      ))}
    </div>
  );
}
