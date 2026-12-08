import { useCallback, useSyncExternalStore } from "react";

const useMediaQuery = (query: string): boolean => {
  // Create the subscribe function.
  const subscribe = useCallback(
    (callback: () => void) => {
      const matchMedia = window.matchMedia(query);
      matchMedia.addEventListener("change", callback);

      return () => {
        matchMedia.removeEventListener("change", callback);
      };
    },
    [query],
  );
  // Create the getSnapshot function.

  const getSnapshot = () => {
    return window.matchMedia(query).matches;
  };
  // Return the result of useSyncExternalStore.
  return useSyncExternalStore(subscribe, getSnapshot);
};

export default useMediaQuery;
