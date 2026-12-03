import { useState } from "react";
import { hexDistance, hexId, type Axial } from "@catan/game-engine";
import { BoardCanvas } from "../rendering/BoardCanvas";

export function App() {
  const [selected, setSelected] = useState<Axial | null>(null);

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between bg-[#3b2a1a] px-4 py-2 text-[#f3ead7]">
        <h1 className="text-lg font-semibold">Catan Online</h1>
        <span className="text-sm opacity-80">Week 1 foundation</span>
      </header>

      <main className="relative min-h-0 flex-1">
        <BoardCanvas onSelect={setSelected} />
      </main>

      <footer className="px-4 py-2 text-sm">
        {selected
          ? `Selected ${hexId(selected)} (distance from center: ${hexDistance({ q: 0, r: 0 }, selected)})`
          : "Hover a hex, click to select it."}
      </footer>
    </div>
  );
}
