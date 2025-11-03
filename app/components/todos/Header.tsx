import { StyleSheet, Text, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { api } from '@/convex/_generated/api';
import { useQuery } from 'convex/react';

import useTheme from '@/app/features/theme/useTheme';

export default function Header() {
    const { theme, colors } = useTheme()

    const todos = useQuery(api.todos.getTodos);

    const numberOfTodos = todos?.length || 0;
    const numberOfCompletedTodos = todos?.filter((todo) => todo.isCompleted).length || 0;
    const completedTodosPercentage = numberOfTodos && numberOfCompletedTodos? (numberOfCompletedTodos * 100) / numberOfTodos: 0;

    return (
        <View style={styles.header}>

            <View style={styles.top}>

                <LinearGradient
                    colors={[colors.primary, colors.primary]}
                    style={styles.iconContainer}
                >

                    <Ionicons name='flash' size={28} color='#fff' />

                </LinearGradient>

                <View>

                    <Text style={[styles.title, { color: theme === 'dark' ? colors.light : colors.dark }]}>Today&apos;s Tasks 👀</Text>

                    <Text style={[styles.subtitle, { color: theme === 'dark' ? colors.light : colors.dark }]}>
                        {numberOfCompletedTodos} of {numberOfTodos} completed
                    </Text>

                </View>

            </View>

            <View style={styles.progressContainer}>

                <View style={styles.progressBarContainer}>

                    <View
                        style={[
                            styles.progressBar,
                            { backgroundColor: colors.primary, width: `${completedTodosPercentage}%` },
                        ]}
                    >

                    </View>
                </View>

                <Text style={[styles.progress, { color: colors.primary }]}>

                    {Math.round(completedTodosPercentage)}%

                </Text>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        rowGap: 25,
    },

    top: {
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: 10,
    },

    iconContainer: {
        width: 60,
        height: 60,
        padding: 10,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },

    title: {
        color: '#fff',
        fontSize: 25,
        fontWeight: 'bold',
    },

    subtitle: {
        color: '#aaa',
        fontSize: 16,
        fontWeight: 'normal',
    },

    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: 20,
    },

    progressBarContainer: {
        backgroundColor: '#aaa',
        height: 10,
        borderRadius: 100,
        flex: 1,
    },

    progressBar: {
        height: 10,
        borderRadius: 100,
    },

    progress: {
        fontSize: 16,
        fontWeight: 'normal',
    },
});
