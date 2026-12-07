import { useState } from 'react';

export function useToggle(initialState: boolean = false) {
  const [isActive, setIsActive] = useState<boolean>(initialState);

  const toggle = () => setIsActive(!isActive);

  return { isActive, toggle };
}