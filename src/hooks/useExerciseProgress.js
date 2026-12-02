import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'amma_exercise_completed_v1';

function readStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function useExerciseProgress() {
  const [completedMap, setCompletedMap] = useState(() => readStorage());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedMap));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [completedMap]);

  const isCompleted = useCallback(
    (exerciseId) => Boolean(completedMap[exerciseId]),
    [completedMap]
  );

  const toggleExercise = useCallback((exerciseId) => {
    setCompletedMap((prev) => {
      const next = { ...prev };
      if (next[exerciseId]) {
        delete next[exerciseId];
      } else {
        next[exerciseId] = true;
      }
      return next;
    });
  }, []);

  const markCompleted = useCallback((exerciseId) => {
    setCompletedMap((prev) => ({ ...prev, [exerciseId]: true }));
  }, []);

  const resetDay = useCallback((exerciseIds) => {
    setCompletedMap((prev) => {
      const next = { ...prev };
      exerciseIds.forEach((id) => {
        delete next[id];
      });
      return next;
    });
  }, []);

  return {
    isCompleted,
    toggleExercise,
    markCompleted,
    resetDay,
  };
}

