import { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { api } from '@/convex/_generated/api';
import { useMutation } from 'convex/react';

import { colors } from '../../constants';
import useTheme from '@/app/features/theme/useTheme';

export default function AddTodo() {
    const { colors, theme } = useTheme();

    const [newTodo, setNewTodo] = useState<string>('');

    const addTodoMutation = useMutation(api.todos.addTodo);

    const handleAddTodo = async () => {
        if (newTodo.trim()) {
            try {
                await addTodoMutation({ text: newTodo });
                setNewTodo('');
            } catch (error) {
                console.error('Failed to add todo: ', error);
                Alert.alert('Error', 'Failed to add todo');
            }
        }
    };

    return (
        <View style={styles.addTodo}>

            <View style={styles.addTodoInputContainer}>

                <TextInput
                    style={[styles.addTodoInput, { color: theme === 'light' ? colors.dark : colors.light }]}
                    value={newTodo}
                    onChangeText={setNewTodo}
                    onSubmitEditing={handleAddTodo}
                    placeholder='What need to be done ?'
                    placeholderTextColor={theme === 'dark' ? colors.light: colors.dark }
                />

            </View>

            <TouchableOpacity
                onPress={handleAddTodo}
                disabled={!newTodo.trim()}
            >
                
                <View
                    style={[
                        styles.addTodoButtonContainer,
                        newTodo.trim()
                            ? { backgroundColor: colors.primary }
                            : { backgroundColor: colors.themeTertiary }
                    ]}
                >

                    <Text style={styles.addTodoButtonText}>+</Text>

                </View>

            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    addTodo: {
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: 20,
    },

    addTodoInputContainer: {
        paddingVertical: 5,
        paddingHorizontal: 20,
        borderWidth: 2,
        borderColor: '#aaa',
        borderRadius: 15,
        flex: 1,
    },

    addTodoInput: {
        color: '#fff',
    },

    addTodoButtonContainer: {
        width: 40,
        height: 40,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },

    addTodoButtonContainerUnactive: {
        borderRadius: 100,
    },

    addTodoButtonText: {
        color: '#fff',
        fontSize: 25,
        fontWeight: 'bold',
    },
});