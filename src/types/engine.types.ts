import React from 'react';

// --- ENGINE CONTRACTS (Section 4) ---

export type EngineState = 'IDLE' | 'COUNTDOWN' | 'RUNNING' | 'PAUSED' | 'ROUND_OVER' | 'TOURNAMENT_OVER';

export interface EngineContext {
  playerName: string;
  currentRound: number;              // 0-indexed
  totalRounds: number;
  currentScore: number;              // accumulated across previous rounds
  roundTimeLimit: number;            // milliseconds
}

export interface EngineCallbacks {
  onRoundComplete: (result: RoundResult) => void;
  onPlayerEliminated: () => void;
  onScoreUpdate: (delta: number) => void;   // real-time HUD updates only
}

export interface RoundResult {
  roundIndex: number;
  score: number;                     // points earned this round
  timeTaken: number;                 // ms from RUNNING start to completion
  survived: boolean;
  metadata: Record<string, number>;  // game-specific stats (steps, hits, etc.)
}

export interface GameEngineProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  game: MiniGameContract;
  context: EngineContext;
  callbacks: EngineCallbacks;
  isPaused: boolean;
}

// --- MINI-GAME CONTRACTS (Section 5) ---

export type GameState = 'WAITING' | 'ACTIVE' | 'PAUSED' | 'WIN' | 'LOSE' | 'TIMEOUT';

export interface TickResult {
  state: GameState;
  score: number;
  frameDrawn: boolean;               // Engine skips RAF bookkeeping if false
}

export interface GameInputEvent {
  type: 'keydown' | 'keyup' | 'pointerdown' | 'pointerup' | 'pointermove';
  key?: string;                      // for keyboard events
  x?: number;                        // canvas-relative coordinates
  y?: number;
  pressure?: number;                 // 0–1 for pointer events
}

export interface GameConfig {
  width: number;                     // canvas pixel width
  height: number;                    // canvas pixel height
  difficulty: 1 | 2 | 3;             // computed by Tournament Shell from round index
  seed: number;                      // deterministic RNG seed
}

export interface MiniGameContract {
  // Identity
  id: string;                        // e.g. "red-light-green-light"
  displayName: string;
  roundIndex: number;                // which tournament position this occupies
  timeLimit: number;                 // ms — canonical, not overridable per-game
  maxScore: number;                  // ceiling for this game's score contribution

  // Lifecycle
  init(canvas: HTMLCanvasElement, config: GameConfig): void;
  start(): void;
  tick(deltaMs: number, elapsed: number): TickResult;
  handleInput(event: GameInputEvent): void;
  pause(): void;
  resume(): void;
  destroy(): void;

  // Read-only state
  readonly state: GameState;
  readonly score: number;
  readonly lives: number;
}