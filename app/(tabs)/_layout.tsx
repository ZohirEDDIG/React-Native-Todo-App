import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import useTheme from '../features/theme/useTheme';

export default function TabsLayout() {
    const { colors } = useTheme();

    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarStyle: {
                backgroundColor: colors.themePrimary,
            },
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: '#aaa',
        }}>
            <Tabs.Screen
                name='index'
                options={{
                    title: 'Todos',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='flash' color={color} size={size} />
                    )
                }}
            />
            <Tabs.Screen
                name='settings'
                options={{
                    title: 'Settings',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='settings' color={color} size={size} />
                    )
                }}
            />
        </Tabs>
    );
}
