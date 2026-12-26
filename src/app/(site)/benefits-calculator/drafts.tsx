"use client";
import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

// Lifetime is the current check. Do not put answers in history, URLs or browser storage.
export const DraftContext = createContext<{
  values: Map<string, unknown>;
  screen: string;
} | null>(null);
export function useDraft<T>(
  name: string,
  initial: T,
): [T, Dispatch<SetStateAction<T>>] {
  const draft = useContext(DraftContext);
  const key = draft?.screen + ":" + name;
  const [value, set] = useState<T>(() =>
    draft?.values.has(key) ? (draft.values.get(key) as T) : initial,
  );
  const update: Dispatch<SetStateAction<T>> = (action) => {
    const next =
      typeof action === "function"
        ? (action as (previous: T) => T)(value)
        : action;
    if (draft) draft.values.set(key, next);
    set(next);
  };
  return [value, update];
}
