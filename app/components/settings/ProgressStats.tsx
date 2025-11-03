import { Text, View, StyleSheet } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

import useTheme  from '@/app/features/theme/useTheme';

export default function ProgressStats() {
    const { theme, colors } = useTheme();

    const todos = useQuery(api.todos.getTodos);

    const numberOfTodos = todos?.length || 0;
    const numberOfCompletedTodos = todos?.filter((todo) => todo.isCompleted).length || 0;
    const numberOfUncompletedTodos = (numberOfTodos && numberOfCompletedTodos ) ? numberOfTodos - numberOfCompletedTodos : 0;


    const progressStats = [
        {
            id: 1,
            icon: 'list-outline',
            name: 'Total Todos',
            color: colors.primary,
            value: numberOfTodos,
        },
        {
            id: numberOfCompletedTodos,
            icon: 'checkmark-outline',
            name: 'Completed',
            color: colors.success,
            value: numberOfCompletedTodos,
        },
        {
            id: 3,
            icon: 'time-outline',
            name: 'Active',
            color: colors.warning,
            value: numberOfUncompletedTodos,
        },
    ];

    return (
        <LinearGradient 
            colors={[colors.themePrimary, colors.themeTertiary]} 
            style={styles.linearGradient}>

            <View style={styles.progressStats}>

                <Text style={[styles.title, { color: theme === 'light' ? colors.dark : colors.light }]}>
                    Progress Stats
                </Text>

                <View style={styles.progressStatsContainer}>

                    {
                        
                        progressStats.map((progressStat) => (

                            <LinearGradient
                                key={progressStat.id}
                                colors={[colors.themeTertiary, colors.themePrimary]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={[styles.progressStat, { borderLeftWidth: 5, borderLeftColor: progressStat.color }]}
                            >

                                    <View style={[styles.iconContainer, { backgroundColor: progressStat.color }]}>

                                        <Ionicons name={progressStat.icon as 'search' } color='#fff' size={25} />

                                    </View>

                                    <View>

                                        <Text style={[styles.value, { color: theme === 'light' ? colors.dark : colors.light }]}>{progressStat.value}</Text>

                                        <Text style={[styles.name, { color: colors.secondary }]}>{progressStat.name}</Text>

                                    </View>

                            </LinearGradient>

                        ))
                    }

                </View>

            </View>

        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    linearGradient: {
        borderRadius: 20,
    },

    progressStats: {
        padding: 25,
        rowGap: 20,
    },

    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },

    progressStatsContainer: {
        rowGap: 20,
    },

    progressStat: {
        padding: 20,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: 20,
    },


    iconContainer: {
        width: 50,
        height: 50,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100,
    },

    value: {
        fontSize: 25,
        fontWeight: 'bold'
    },

    name: {
        fontSize: 14,
        fontWeight: 'bold'
    }
});