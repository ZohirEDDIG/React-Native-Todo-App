import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

import { api } from '@/convex/_generated/api';
import { useQuery } from 'convex/react';

import AddTodo from '../components/todos/AddTodo';
import Header from '../components/todos/Header';
import LoadingSpinner from '../components/todos/LoadingSpinner';
import Todos from '../components/todos/Todos';

import useTheme from '../features/theme/useTheme';

export default function Index() {
    const { theme, colors } = useTheme();

    const todos = useQuery(api.todos.getTodos);

    const isLoading = todos === undefined;

    return (
        <LinearGradient
            colors={[colors.themeTertiary, colors.themePrimary]}
            style={styles.linearGradient}
        >
            <SafeAreaView style={styles.todos} edges={['top']}>

                <StatusBar
                    backgroundColor='transparent'
                    style={theme === 'dark' ? 'light' : 'dark'}
                    translucent
                />

                {
                    isLoading ? (
                    
                        <LoadingSpinner />

                    ) : (

                    <>
                        <Header />

                        <AddTodo />

                        <Todos />
                    </>
                )} 

            </SafeAreaView>

        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    linearGradient: {
        flex: 1,
    },

    todos: {
        padding: 20,
        flex: 1,
        rowGap: 25,
    },
});