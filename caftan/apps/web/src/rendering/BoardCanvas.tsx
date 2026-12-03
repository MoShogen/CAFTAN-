import { Application } from "pixi.js";
import { useEffect, useRef } from "react";
import type { Axial } from "@catan/game-engine";
import { createHexBoard } from "./hexBoard";

interface Props {
  onSelect?: (hex: Axial | null) => void;
}

/** Hosts the PixiJS 8 canvas inside React. Pixi init is async, so cleanup must handle a late init (StrictMode). */
export function BoardCanvas({ onSelect }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const app = new Application();
    let cancelled = false;
    let initialized = false;

    void (async () => {
      await app.init({
        resizeTo: host,
        background: 0x2e6f95,
        antialias: true,
        autoDensity: true,
        resolution: window.devicePixelRatio || 1,
      });
      initialized = true;
      if (cancelled) {
        app.destroy(true, { children: true });
        return;
      }
      host.appendChild(app.canvas);

      const board = createHexBoard((h) => onSelectRef.current?.(h));
      app.stage.addChild(board.container);

      const center = () => {
        board.container.position.set(app.screen.width / 2, app.screen.height / 2);
        // The 19-hex board spans roughly 560px at size 48; scale to fit the viewport.
        const fit = Math.min(app.screen.width, app.screen.height) / 560;
        board.container.scale.set(Math.min(fit, 1.4));
      };
      center();
      app.renderer.on("resize", center);
    })();

    return () => {
      cancelled = true;
      if (initialized) app.destroy(true, { children: true });
    };
  }, []);

  return <div ref={hostRef} className="absolute inset-0 touch-none" />;
}
