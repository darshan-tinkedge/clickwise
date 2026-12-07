import { useEffect, useState } from 'react';
import { CHANGE_EVENT } from '../services/storage';

/** Re-reads local data whenever CLICKWISE storage changes (this tab or another). */
export function useStoredData<T>(reader: () => T): T {
  const [value, setValue] = useState<T>(reader);
  useEffect(() => {
    const update = () => setValue(reader());
    window.addEventListener(CHANGE_EVENT, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(CHANGE_EVENT, update);
      window.removeEventListener('storage', update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return value;
}
