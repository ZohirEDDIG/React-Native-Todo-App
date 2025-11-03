import { createContext } from 'react';

import { ThemeColorsType } from '@/app/constants';

type ThemeContextType = {
  theme: 'light' | 'dark';
  changeTheme: () => void;
  colors: ThemeColorsType;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export default ThemeContext;