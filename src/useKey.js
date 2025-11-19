import { useEffect } from "react";

export default function useKey(key, action) {
  useEffect(() => {
    function callback(e) {
      if (e.code.toLowerCase() === key.toLowerCase()) {
        action();
      }
    }

    document.addEventListener("keydown", callback);

    // Clean up before unmonting
    return () => {
      document.removeEventListener("keydown", callback);
    };
  }, [action, key]);
}
