"use client";

import { useMemo, useReducer } from "react";
import {
  BACK_POINTS,
  DAILY_REWARDS,
  DAY7_BONUS,
  MAX_POINTS,
  SEAT_POINTS,
} from "./constants";

export type CuratorState = {
  walletInit: boolean;
  deposited: boolean;
  checkins: boolean[];
  backed: boolean;
  followedAgentIds: string[];
  autoPulse: boolean;
};

const INITIAL_STATE: CuratorState = {
  walletInit: false,
  deposited: false,
  checkins: [true, true, true, false, false, false, false],
  backed: false,
  followedAgentIds: [],
  autoPulse: false,
};

export type CuratorAction =
  | { type: "toggle-init" }
  | { type: "toggle-deposit" }
  | { type: "toggle-back" }
  | { type: "back-agent"; agentId: string }
  | { type: "pulse-next" }
  | { type: "toggle-auto" };

function reducer(state: CuratorState, action: CuratorAction): CuratorState {
  switch (action.type) {
    case "toggle-init": {
      const next = !state.walletInit;
      return { ...state, walletInit: next, deposited: next ? state.deposited : false };
    }
    case "toggle-deposit": {
      if (!state.walletInit) return state;
      return { ...state, deposited: !state.deposited };
    }
    case "toggle-back":
      // Reset all follows (kept for future "reset" affordances; not wired in current UI).
      return { ...state, backed: false, followedAgentIds: [] };
    case "back-agent": {
      if (state.followedAgentIds.includes(action.agentId)) return state;
      return {
        ...state,
        backed: true,
        followedAgentIds: [...state.followedAgentIds, action.agentId],
      };
    }
    case "pulse-next": {
      if (state.autoPulse) return state;
      const nextDay = state.checkins.indexOf(false);
      if (nextDay === -1) return state;
      const checkins = state.checkins.slice();
      checkins[nextDay] = true;
      return { ...state, checkins };
    }
    case "toggle-auto": {
      const next = !state.autoPulse;
      return {
        ...state,
        autoPulse: next,
        checkins: next ? Array(7).fill(true) : state.checkins,
      };
    }
    default:
      return state;
  }
}

export function useCurator() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const derived = useMemo(() => {
    const seatDone = state.walletInit && state.deposited;
    const streakCount = state.checkins.filter(Boolean).length;
    const streakComplete = state.checkins.every(Boolean);
    const dailyEarned = state.checkins.reduce(
      (s, d, i) => s + (d ? DAILY_REWARDS[i] : 0),
      0,
    );
    const earned =
      (seatDone ? SEAT_POINTS : 0) +
      dailyEarned +
      (streakComplete ? DAY7_BONUS : 0) +
      (state.backed ? BACK_POINTS : 0);
    const completedMoves = [seatDone, state.backed, streakComplete].filter(Boolean).length;
    const pct = Math.round((earned / MAX_POINTS) * 100);
    return {
      seatDone,
      streakCount,
      streakComplete,
      dailyEarned,
      earned,
      completedMoves,
      pct,
      remaining: MAX_POINTS - earned,
    };
  }, [state]);

  return { state, dispatch, derived };
}
