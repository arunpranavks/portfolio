'use client';

import React from 'react';
import { ToggleButton, useTheme } from '@/once-ui/components';

export const ThemeToggle: React.FC = () => {
  const { resolvedTheme, setTheme } = useTheme();
  
  return (
    <>
      <ToggleButton
        prefixIcon={resolvedTheme === 'dark' ? 'sun' : 'moon'}
        onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
        selected={false}
        aria-label={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
      />
    </>
  );
};
