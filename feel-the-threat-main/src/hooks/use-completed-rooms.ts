import { useEffect, useState } from "react";
import { readCompletedRooms } from "@/lib/release-policy";
import { safeLocalStorage } from "@/lib/storage";

export function useCompletedRooms() {
  const [completed, setCompleted] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    const read = () => setCompleted(readCompletedRooms((key) => safeLocalStorage.getItem(key)));
    read();
    window.addEventListener("storage", read);
    window.addEventListener("phisplay:progress", read);
    return () => {
      window.removeEventListener("storage", read);
      window.removeEventListener("phisplay:progress", read);
    };
  }, []);
  return completed;
}
