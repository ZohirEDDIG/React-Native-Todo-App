import { Text, View, StyleSheet, TouchableOpacity, Alert } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';

import useTheme from '@/app/features/theme/useTheme';

export default function DangerZone() {
    const { colors } = useTheme()

    const clearAllTodosMutation = useMutation(api.todos.clearAllTodos);

    const handleResetApp = async () => {
        Alert.alert('Reset App',
            'This will delete all your todos permanently. This action cannot be undone',
            [
                {
                    'text': 'Cancel', style: 'cancel',
                },
                {
                    'text': 'Delete All', style: 'destructive', onPress:  async () => {
                        try {
                            await clearAllTodosMutation();
                            Alert.alert('Yuur app has been reseted. All your todos are gone');
                        } catch (error) {
                            console.error('Error reseting app:', error);
                            Alert.alert('Error reseting app');
                        }
                    }
                }
            ]
        );
    };

    return (
        <LinearGradient colors={[colors.themeTertiary, colors.themePrimary]} style={styles.linearGradient}>

            <View style={styles.progressStats}>

                <Text style={[styles.title, { color: colors.danger }]}>Danger Zone</Text>
                        

                <TouchableOpacity
                    onPress={handleResetApp}
                    style={styles.button}
                
                >
                    <View style={styles.left}>


                        <View style={[styles.iconContainer, { backgroundColor: colors.danger }]}>

                            <Ionicons name='trash-outline' color='#fff' size={25} />

                        </View>

                        <Text style={[styles.text, { color: colors.danger }]}>Reset App</Text>

                    </View>

                    
                    <Ionicons name='chevron-forward-outline' color={colors.secondary} size={25} />


                </TouchableOpacity>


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

    button: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        columnGap: 20,
        borderRadius: 10,
    },

    left: {
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: 10,
    },

    iconContainer: {
        width: 50,
        height: 50,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },

    text: {
        fontSize: 16,
    }
});