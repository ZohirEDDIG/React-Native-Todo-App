import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import ToggleSwitch from './ToggleSwitch';
import useTheme from '@/app/features/theme/useTheme';

export default function Preferences() {
    const { theme, changeTheme, colors } = useTheme();

    const [isDarkThemeOn, setIsDarkThemeOn] = useState(theme === 'dark');
    const [isNotificationsOn, setIsNotificationsOn] = useState(false);
    const [isAutoSyncOn, setIsAutoSyncOn] = useState(false);

    useEffect(() => {
        if (isDarkThemeOn && theme !== 'dark') {
            changeTheme();
        } else if (!isDarkThemeOn && theme !== 'light') {
            changeTheme();
        }
    }, [isDarkThemeOn]);


    const preferences = [
        {
            id: 1,
            icon: 'moon-sharp',
            name: 'Dark Mode',
            color: colors.primary,
            value: isDarkThemeOn,
            setValue: setIsDarkThemeOn,
        },
        {
            id: 2,
            icon: 'notifications-sharp',
            name: 'Notifications',
            color: colors.warning,
            value: isNotificationsOn,
            setValue: setIsNotificationsOn,
        },
        {
            id: 3,
            icon: 'refresh-sharp',
            name: 'Auto Sync',
            color: colors.success,
            value: isAutoSyncOn,
            setValue: setIsAutoSyncOn,
        },
    ];

    return (
        <LinearGradient 
            colors={[colors.themePrimary, colors.themeTertiary]} 
            style={styles.linearGradient}>

            <View style={styles.preferences}>

                <Text style={[styles.title, { color: theme === 'light' ? colors.dark : colors.light }]}>Preferences</Text>

                <View style={styles.preferencesContainer}>

                    {preferences.map((pref) => (

                        <View key={pref.id} style={styles.preference}>
                            
                            <View style={styles.left}>

                                <View style={[ styles.iconContainer, { backgroundColor: pref.color }]}>

                                    <Ionicons name={pref.icon as 'search'} color='#fff' size={25}/>
                                
                                </View>

                                <Text style={[styles.preferenceText, { color: theme === 'light' ? colors.dark : colors.light }]}>{pref.name}</Text>

                            </View>

                            <ToggleSwitch
                                isOn={pref.value}
                                onToggle={pref.setValue}
                                activeColor={pref.color}
                            />  

                        </View>

                    ))}

                </View>

            </View>

        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    linearGradient: {
        borderRadius: 20,
    },

    preferences: {
        padding: 25,
        rowGap: 20,
    },

    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },

    preferencesContainer: {
        rowGap: 20,
    },

    preference: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    left: {
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: 10,
    },

    iconContainer: {
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },

    preferenceText: {
        fontSize: 16,
    },
});