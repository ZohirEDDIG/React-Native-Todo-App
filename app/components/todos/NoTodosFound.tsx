import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';
import useTheme from '@/app/features/theme/useTheme';

export default function NoTodosFound() {
    const { theme, colors } = useTheme();

    return (
        <View style={styles.noTodosFound}>

            <View style={styles.iconContainer}>

                <Ionicons name='clipboard-outline' size={80} color='#aaa' />

            </View>

            <Text style={[styles.title, { color: theme === 'dark' ? colors.light : colors.dark }]}>No todos yet!</Text>

            <Text style={{ color: theme === 'dark' ? colors.light : colors.dark }}>Add your first todo above to get started</Text>

        </View>
    );
}

const styles = StyleSheet.create({
    noTodosFound: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        rowGap: '10'
    },

    iconContainer: {
        backgroundColor: '#b1b1b1',
        borderRadius: 100,
        padding: 20,
        opacity: 0.2
    },

    icon: {
        fontSize: 25,
        fontWeight: 'bold'
    },

    title: {
        fontSize: 25,
        fontWeight: 'bold'
    },


});