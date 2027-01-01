import { useTranslation } from "react-i18next";
import { useLanguage } from "../../../shared/language/language";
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
  FiPause,
  FiPlay,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import PageMeta from "../../../components/page-meta/PageMeta";
import "./Tetris.scss";
import {
  ROWS,
  COLS,
  getProgress,
  randomTetromino,
  emptyBoard,
  collide,
  rotate,
} from "./tetrisHelpers";

const PIECE_NAMES = ["I", "O", "T", "L", "J", "S", "Z"];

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
    id: "left",
    shortcut: "ArrowLeft",
    key: "←",
    icon: FiArrowLeft,
  },
  {
    id: "down",
    shortcut: "ArrowDown",
    key: "↓",
    icon: FiArrowDown,
  },
  {
    id: "right",
    shortcut: "ArrowRight",
    key: "→",
    icon: FiArrowRight,
  },
  {
    id: "rotate",
    shortcut: "ArrowUp",
    key: "↑",
    icon: FiRotateCw,
  },
  {
    id: "drop",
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
  const { url } = useLanguage();
  const { t } = useTranslation("games");
  const [board, setBoard] = useState(emptyBoard);
  const [shape, setShape] = useState(randomTetromino);
  const [nextShape, setNextShape] = useState(randomTetromino);
  const [pos, setPos] = useState({ x: 3, y: 0 });
  const [status, setStatus] = useState<"playing" | "paused" | "over">(
    "playing",
  );
  const paused = status === "paused";
  const gameOver = status === "over";
  const [lines, setLines] = useState(0);
  const score = lines * 100;
  const { level, dropInterval } = getProgress(lines);

  // Refs to always have current state in callbacks without re-creating them
  const boardRef = useRef(board);
  const shapeRef = useRef(shape);
  const posRef = useRef(pos);
  const nextShapeRef = useRef(nextShape);
  const statusRef = useRef(status);

  useLayoutEffect(() => {
    boardRef.current = board;
    shapeRef.current = shape;
    posRef.current = pos;
    nextShapeRef.current = nextShape;
    statusRef.current = status;
  }, [board, shape, pos, nextShape, status]);

  const move = useCallback((dx: number, dy: number) => {
    if (statusRef.current !== "playing") return;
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

      if (linesCleared > 0) setLines((total) => total + linesCleared);

      // Next piece
      const queued = nextShapeRef.current;
      const startPos = { x: 3, y: 0 };
      if (collide(filtered, queued, startPos)) {
        setStatus("over");
      } else {
        setShape(queued);
        setNextShape(randomTetromino());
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
    if (status !== "playing") return;
    const interval = setInterval(() => {
      move(0, 1);
    }, dropInterval);
    return () => clearInterval(interval);
  }, [status, move, dropInterval]);

  const handleControl = useCallback(
    (shortcut: (typeof controls)[number]["shortcut"]) => {
      if (statusRef.current !== "playing") return;
      if (shortcut === "ArrowLeft") move(-1, 0);
      if (shortcut === "ArrowRight") move(1, 0);
      if (shortcut === "ArrowDown") move(0, 1);
      if (shortcut === "ArrowUp") rotateShape();
      if (shortcut === " ") drop();
    },
    [move, rotateShape, drop],
  );

  const togglePause = useCallback(() => {
    setStatus((current) => {
      if (current === "over") return current;
      return current === "playing" ? "paused" : "playing";
    });
  }, []);

  // Handle keyboard input
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || statusRef.current === "over")
        return;
      if (e.key.toLowerCase() === "p") {
        if (!e.repeat) togglePause();
        return;
      }
      if (statusRef.current === "paused") return;
      const control = controls.find(({ shortcut }) => shortcut === e.key);
      if (!control) return;
      e.preventDefault();
      handleControl(control.shortcut);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleControl, togglePause]);

  const restart = useCallback(() => {
    setBoard(emptyBoard());
    setShape(randomTetromino());
    setNextShape(randomTetromino());
    setPos({ x: 3, y: 0 });
    setLines(0);
    setStatus("playing");
  }, []);

  // Draw the board with current piece
  const displayBoard = gameOver ? board : merge(board, shape, pos);
  const preview = nextShape.flat();
  const pauseLabel = t(paused ? "tetris.resume" : "tetris.pause");
  const nextPiece = Math.max(...preview) - 1;

  return (
    <main className="tetris-page orbit-page">
      <PageMeta
        title={t("tetris.title")}
        description={t("tetris.description")}
      />
      <div className="tetris-toolbar">
        <div className="tetris-actions">
          <Link to={url("/games")} aria-label={t("back")}>
            <FiArrowLeft aria-hidden="true" /> <span>{t("back")}</span>
          </Link>
          <button
            type="button"
            aria-label={pauseLabel}
            aria-keyshortcuts="P"
            title={t("tetris.pauseShortcut", { action: pauseLabel })}
            onClick={togglePause}
            disabled={gameOver}
          >
            {paused ? (
              <FiPlay aria-hidden="true" />
            ) : (
              <FiPause aria-hidden="true" />
            )}
            <span>
              {pauseLabel} <kbd>P</kbd>
            </span>
          </button>
        </div>
        <h1>{t("tetris.title")}</h1>
        <div
          className="tetris-stats"
          role="group"
          aria-label={t("tetris.stats")}
        >
          <div className="tetris-score">
            <span>
              {t("tetris.score")} <strong>{score}</strong>
            </span>
            <span>
              {t("tetris.lines")} <strong>{lines}</strong>
            </span>
            <span>
              {t("tetris.level")} <strong>{level}</strong>
            </span>
          </div>
          <div className="tetris-next">
            {t("tetris.next")}
            <div
              role="img"
              aria-label={t("tetris.nextPiece", {
                piece: PIECE_NAMES[nextPiece],
              })}
              style={{
                gridTemplateColumns: `repeat(${nextShape[0].length}, max-content)`,
                color: COLORS[nextPiece],
              }}
            >
              {preview.map((cell, index) => (
                <span key={index} className={cell ? "block" : undefined} />
              ))}
            </div>
          </div>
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
            {paused && (
              <div className="tetris-overlay paused">
                <strong role="status">{t("tetris.paused")}</strong>
                <button type="button" onClick={togglePause}>
                  <FiPlay aria-hidden="true" /> {t("tetris.resume")}
                </button>
              </div>
            )}
            {gameOver && (
              <div className="tetris-overlay">
                <strong role="status">{t("tetris.over")}</strong>
                <button type="button" onClick={restart}>
                  <FiRefreshCw aria-hidden="true" /> {t("tetris.restart")}
                </button>
              </div>
            )}
          </div>
          <div
            className="tetris-controls"
            role="group"
            aria-label={t("tetris.controls")}
          >
            {controls.map(({ id, key, icon: Icon, shortcut }) => {
              const label = t(`tetris.actions.${id}`);
              return (
                <button
                  type="button"
                  key={id}
                  aria-label={label}
                  title={label}
                  onClick={() => handleControl(shortcut)}
                  disabled={status !== "playing"}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                  <kbd>{key === "Space" ? t("tetris.space") : key}</kbd>
                </button>
              );
            })}
          </div>
          <div className="coin-door" aria-hidden="true" />
        </div>
      </div>
    </main>
  );
};

export default Tetris;
