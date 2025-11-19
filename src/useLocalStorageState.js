import { useState, useEffect } from "react";

export default function useLocalStorageState(inital, key) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return JSON.parse(stored) || inital;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
