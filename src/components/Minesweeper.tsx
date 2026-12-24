"use client";

import { useState, type MouseEvent } from "react";

const SIDE = 9;
const CELLS = SIDE * SIDE;
const FIRST_MINES = [3, 16, 23, 35, 40, 47, 58, 60, 69, 74];

function neighbours(index: number) {
  const row = Math.floor(index / SIDE);
  const col = index % SIDE;
  const result: number[] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const r = row + dr;
      const c = col + dc;
      if ((dr || dc) && r >= 0 && r < SIDE && c >= 0 && c < SIDE) result.push(r * SIDE + c);
    }
  }
  return result;
}

const countMines = (index: number, mines: number[]) =>
  neighbours(index).filter((n) => mines.includes(n)).length;

// Despeje recursivo, igual que en la versión original en C.
function reveal(index: number, mines: number[], open: Set<number>) {
  if (open.has(index)) return open;
  open.add(index);
  if (countMines(index, mines) === 0) neighbours(index).forEach((n) => reveal(n, mines, open));
  return open;
}

function newGame(mines: number[]) {
  const start = Array.from({ length: CELLS }, (_, i) => i).find(
    (i) => !mines.includes(i) && countMines(i, mines) === 0,
  );
  return {
    mines,
    open: start === undefined ? new Set<number>() : reveal(start, mines, new Set()),
    flags: new Set<number>(),
    over: false,
  };
}

function randomMines() {
  const mines = new Set<number>();
  while (mines.size < FIRST_MINES.length) mines.add(Math.floor(Math.random() * CELLS));
  return [...mines];
}

export default function Minesweeper() {
  const [game, setGame] = useState(() => newGame(FIRST_MINES));
  const [flagMode, setFlagMode] = useState(false);
  const { mines, open, flags, over } = game;
  const won = !over && open.size === CELLS - mines.length;

  const toggleFlag = (index: number) => {
    if (over || won || open.has(index)) return;
    const next = new Set(flags);
    if (!next.delete(index)) next.add(index);
    setGame({ ...game, flags: next });
  };

  const press = (index: number) => {
    if (flagMode) return toggleFlag(index);
    if (over || won || flags.has(index)) return;
    if (mines.includes(index)) return setGame({ ...game, over: true });
    setGame({ ...game, open: reveal(index, mines, new Set(open)) });
  };

  const rightClick = (event: MouseEvent, index: number) => {
    event.preventDefault();
    toggleFlag(index);
  };

  return (
    <div className="w-full max-w-[428px]">
      <div className="meta flex items-center justify-between">
        <span aria-live="polite">
          Buscaminas · {over ? "boom" : won ? "ganaste" : `${mines.length - flags.size} minas`}
        </span>
        <span className="flex gap-4">
          <button type="button" className="meta-button" aria-pressed={flagMode} onClick={() => setFlagMode(!flagMode)}>
            {flagMode ? "⚑ marcando" : "⚑ marcar"}
          </button>
          <button type="button" className="meta-button" onClick={() => setGame(newGame(randomMines()))}>
            Reiniciar ↻
          </button>
        </span>
      </div>

      <div className="grid grid-cols-9 gap-1">
        {Array.from({ length: CELLS }, (_, i) => {
          const mine = mines.includes(i);
          const shown = open.has(i) || (over && mine);
          const count = countMines(i, mines);
          const label = shown ? (mine ? "●" : count || "") : flags.has(i) ? "⚑" : "";
          return (
            <button
              key={i}
              type="button"
              className={`cell ${shown ? "cell-open" : ""} ${mine && shown ? "cell-mine" : ""}`}
              aria-label={`Fila ${Math.floor(i / SIDE) + 1}, columna ${(i % SIDE) + 1}: ${
                shown ? (mine ? "mina" : `${count} minas cerca`) : flags.has(i) ? "marcada" : "tapada"
              }`}
              onClick={() => press(i)}
              onContextMenu={(e) => rightClick(e, i)}
            >
              {label}
            </button>
          );
        })}
      </div>

      <p className="meta mt-3 leading-relaxed">
        Click abre · click derecho marca
        <br />
        Lo programé primero en C, acá está en React
      </p>
    </div>
  );
}
