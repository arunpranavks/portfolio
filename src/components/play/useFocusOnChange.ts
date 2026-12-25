import { useEffect, useRef } from "react";

/** Moves focus to the new question, so keyboard and screen reader users don't lose their place. */
export function useFocusOnChange<T extends HTMLElement>(value: unknown) {
  const ref = useRef<T>(null);
  const previous = useRef(value);
  useEffect(() => {
    if (previous.current !== value) ref.current?.focus();
    previous.current = value;
  }, [value]);
  return ref;
}
