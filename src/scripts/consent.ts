export type Choice = 'granted' | 'denied';

// Reading `localStorage` itself can throw, so it stays inside the try.
export function readChoice(storage?: Storage): Choice | null {
  try {
    const value = (storage ?? localStorage).getItem('consent');
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function saveChoice(choice: Choice, storage?: Storage): void {
  try {
    (storage ?? localStorage).setItem('consent', choice);
  } catch {
    // Blocked storage: the choice lasts for this page view only.
  }
}
