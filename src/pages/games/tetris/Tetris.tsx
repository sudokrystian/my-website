import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowDown,
  FiChevronsDown,
  FiRotateCw,
  FiRefreshCw,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import PageMeta from "../../../components/page-meta/PageMeta";
import "./Tetris.scss";
import {
  ROWS,
  COLS,
  randomTetromino,
  emptyBoard,
  collide,
  rotate,
} from "./tetrisHelpers";

const INTERVAL = 500; // ms drop speed

const COLORS = [
  "#41f5ff", // I
  "#ffdf52", // O
  "#c081ff", // T
  "#ff9745", // L
  "#568aff", // J
  "#55ff99", // S
  "#ff527c", // Z
];

const controls = [
  {
    label: "Move left",
    shortcut: "ArrowLeft",
    key: "←",
    icon: FiArrowLeft,
  },
  {
    label: "Move down",
    shortcut: "ArrowDown",
    key: "↓",
    icon: FiArrowDown,
  },
  {
    label: "Move right",
    shortcut: "ArrowRight",
    key: "→",
    icon: FiArrowRight,
  },
  {
    label: "Rotate",
    shortcut: "ArrowUp",
    key: "↑",
    icon: FiRotateCw,
  },
  {
    label: "Hard drop",
    shortcut: " ",
    key: "Space",
    icon: FiChevronsDown,
  },
] as const;

function merge(b: number[][], s: number[][], p: { x: number; y: number }) {
  const merged = b.map((row) => [...row]);
  for (let y = 0; y < s.length; ++y) {
    for (let x = 0; x < s[0].length; ++x) {
      if (s[y][x]) merged[p.y + y][p.x + x] = s[y][x];
    }
  }
  return merged;
}
const Tetris: React.FC = () => {
  const [board, setBoard] = useState<number[][]>(emptyBoard());
  const [shape, setShape] = useState<number[][]>(randomTetromino());
  const [pos, setPos] = useState({ x: 3, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  // Refs to always have current state in callbacks without re-creating them
  const boardRef = useRef(board);
  const shapeRef = useRef(shape);
  const posRef = useRef(pos);
  const scoreRef = useRef(score);
  const gameOverRef = useRef(gameOver);

  useLayoutEffect(() => {
    boardRef.current = board;
    shapeRef.current = shape;
    posRef.current = pos;
    scoreRef.current = score;
    gameOverRef.current = gameOver;
  }, [board, shape, pos, score, gameOver]);

  const move = useCallback((dx: number, dy: number) => {
    const currentBoard = boardRef.current;
    const currentShape = shapeRef.current;
    const currentPos = posRef.current;
    const newPos = { x: currentPos.x + dx, y: currentPos.y + dy };

    if (!collide(currentBoard, currentShape, newPos)) {
      setPos(newPos);
    } else if (dy) {
      // Piece lands
      const mergedBoard = merge(currentBoard, currentShape, currentPos);

      // Clear full rows and calculate score
      let linesCleared = 0;
      const filtered = mergedBoard.filter((row) => {
        const isFull = row.every((cell) => cell);
        if (isFull) linesCleared++;
        return !isFull;
      });
      while (filtered.length < ROWS) filtered.unshift(Array(COLS).fill(0));
      setBoard(filtered);

      if (linesCleared > 0) setScore(scoreRef.current + linesCleared * 100);

      // Next piece
      const nextShape = randomTetromino();
      const startPos = { x: 3, y: 0 };
      if (collide(filtered, nextShape, startPos)) {
        setGameOver(true);
      } else {
        setShape(nextShape);
        setPos(startPos);
      }
    }
  }, []);

  const rotateShape = useCallback(() => {
    const rotated = rotate(shapeRef.current);
    if (!collide(boardRef.current, rotated, posRef.current)) setShape(rotated);
  }, []);

  const drop = useCallback(() => {
    const currentShape = shapeRef.current;
    const currentPos = posRef.current;
    const currentBoard = boardRef.current;
    let newY = currentPos.y;
    while (
      !collide(currentBoard, currentShape, { x: currentPos.x, y: newY + 1 })
    ) {
      newY += 1;
    }
    setPos({ ...currentPos, y: newY });
    // Lock the piece on next tick so the ref has the updated pos
    setTimeout(() => move(0, 1), 0);
  }, [move]);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Drop logic
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      move(0, 1);
    }, INTERVAL);
    return () => clearInterval(interval);
  }, [gameOver, move]);

  const handleControl = useCallback(
    (shortcut: (typeof controls)[number]["shortcut"]) => {
      if (gameOverRef.current) return;
      if (shortcut === "ArrowLeft") move(-1, 0);
      if (shortcut === "ArrowRight") move(1, 0);
      if (shortcut === "ArrowDown") move(0, 1);
      if (shortcut === "ArrowUp") rotateShape();
      if (shortcut === " ") drop();
    },
    [move, rotateShape, drop],
  );
  // Handle keyboard input
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (gameOverRef.current || e.altKey || e.ctrlKey || e.metaKey) return;
      const control = controls.find(({ shortcut }) => shortcut === e.key);
      if (!control) return;
      e.preventDefault();
      handleControl(control.shortcut);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleControl]);

  const restart = useCallback(() => {
    setBoard(emptyBoard());
    setShape(randomTetromino());
    setPos({ x: 3, y: 0 });
    setScore(0);
    setGameOver(false);
  }, []);

  // Draw the board with current piece
  const displayBoard = merge(board, shape, pos);

  return (
    <main className="tetris-page orbit-page">
      <PageMeta
        title="Tetris"
        description="Clear the lines before the blocks reach the top!"
      />
      <div className="tetris-toolbar">
        <Link to="/games">
          <FiArrowLeft aria-hidden="true" /> Back to Games
        </Link>
        <h1>Tetris</h1>
        <div className="tetris-score">
          Score <strong>{score}</strong>
        </div>
      </div>
      <div className="tetris-stage">
        <div className="tetris-cabinet">
          <div className="tetris-board">
            {displayBoard.map((row, y) =>
              row.map((cell, x) => (
                <div
                  key={y * COLS + x}
                  className={cell ? "block" : undefined}
                  style={cell ? { color: COLORS[cell - 1] } : undefined}
                />
              )),
            )}
            {gameOver && (
              <div className="tetris-over">
                <strong role="status">Game over</strong>
                <button type="button" onClick={restart}>
                  <FiRefreshCw aria-hidden="true" /> Restart
                </button>
              </div>
            )}
          </div>
          <div
            className="tetris-controls"
            role="group"
            aria-label="Game controls"
          >
            {controls.map(({ label, key, icon: Icon, shortcut }) => (
              <button
                type="button"
                key={label}
                aria-label={label}
                title={label}
                onClick={() => handleControl(shortcut)}
                disabled={gameOver}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
                <kbd>{key}</kbd>
              </button>
            ))}
          </div>
          <div className="coin-door" aria-hidden="true" />
        </div>
      </div>
    </main>
  );
};

export default Tetris;
