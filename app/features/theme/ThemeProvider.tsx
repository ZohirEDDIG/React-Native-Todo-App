import { ReactNode, useEffect, useState } from 'react';

// * AsyncStorage is React Native's simple, primise-base API for presisting small bits of data on a user's device
// * THink of it as the mobile-app equivalent of the browser's localStoarge, but asynchronous and cross-platform
import AsyncStorage from '@react-native-async-storage/async-storage'; 

import ThemeContext from './ThemeContext';

import { lightThemeColors, darkThemeColors } from '@/app/constants';


const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    useEffect(() => {
        AsyncStorage.getItem('theme').then((value) => {
            if (value && value === 'dark') {
                setTheme('dark');
            }
        })
    }, []);

    const changeTheme = async () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        await AsyncStorage.setItem('theme', newTheme);
    };

    const colors = theme === 'light' ? lightThemeColors : darkThemeColors;


    return (
        <ThemeContext.Provider 
            value={{
                theme, 
                changeTheme,
                colors, 
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;