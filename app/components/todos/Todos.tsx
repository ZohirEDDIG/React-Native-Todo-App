import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { api } from '@/convex/_generated/api';
import { Doc, Id } from '@/convex/_generated/dataModel';
import { useMutation, useQuery } from 'convex/react';

import { useState } from 'react';
import NoTodosFound from './NoTodosFound';
import useTheme from '@/app/features/theme/useTheme';

type Todo = Doc<'todos'>;

export default function Todos() {
    const [editingId, setEditingId] = useState<Id<'todos'> | null>(null);
    const [editingText, setEditingText] = useState<string>('');

    const { theme, colors } = useTheme();

    const todos = useQuery(api.todos.getTodos);

    const handleToggleTodoMutation = useMutation(api.todos.toggleTodo);
    const handleDeleteTodoMutation = useMutation(api.todos.deleteTodo);
    const handleUpdateTodoMutation = useMutation(api.todos.updateTodo);

    const handleToggleTodo = async (id: Id<'todos'>) => {
        try {
            await handleToggleTodoMutation({ id });
        } catch (error) {
            console.error('Failed to toggle todo', error);
            Alert.alert('Failed to toggle todo');
        }
    };

    const handleDeleteTodo = async (id: Id<'todos'>) => {
        Alert.alert(
            'Delete todo',
            'Are you sure you want to delete this todo?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await handleDeleteTodoMutation({ id });
                        } catch (error) {
                            console.error('Failed to delete todo', error);
                            Alert.alert('Error', 'Failed to delete todo');
                        }
                    },
                },
            ]
        );
    };

    const handleEditTodo = (todo: Todo) => {
        setEditingId(todo._id);
        setEditingText(todo.text);
    };

    const handleSaveEdit = async (todo: Todo) => {
        if (editingId && editingText) {
            try {
                await handleUpdateTodoMutation({
                    id: editingId,
                    text: editingText.trim(),
                });
                setEditingId(null);
                setEditingText('');
            } catch (error) {
                console.log('Error updating todo', error);
                Alert.alert('Error', 'Failed to update todo');
            }
        }
    };

    const handleCancelEdit = (todo: Todo) => {
        setEditingId(null);
        setEditingText('');
    };

    const renderTodo = ({ item }: { item: Todo }) => {
        return (
            <LinearGradient
                colors={[colors.themeTertiary, colors.themePrimary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.todo}
            >
                <View>
                    <TouchableOpacity
                        style={[
                            styles.checkbox,
                            {
                                backgroundColor: item.isCompleted
                                    ? colors.primary
                                    : colors.themeTertiary,
                            },
                        ]}
                        activeOpacity={0.5}
                        onPress={() => handleToggleTodo(item._id)}
                    >
                        {item.isCompleted ? (
                            <Ionicons name='checkmark' color='#fff' size={20} />
                        ) : null}
                    </TouchableOpacity>
                </View> 

                {editingId === item._id ? (
                    <View style={styles.editCtn}>
                        <View style={styles.updateTodoInputContainer}>
                            <TextInput
                                style={[styles.updateTodoInput, { color: theme === 'dark' ? colors.light: colors.dark }]}
                                value={editingText}
                                onChangeText={setEditingText}
                                onSubmitEditing={handleSaveEdit}
                                placeholder='Edit your todo...'
                                placeholderTextColor='#aaa'
                                autoFocus={true}
                            />
                        </View>

                        <View style={styles.updateButtons}>
                            <TouchableOpacity
                                style={[styles.save,{ backgroundColor: colors.primary }]}
                                activeOpacity={0.5}
                                onPress={() => handleSaveEdit(item)}
                            >
                                <Text style={{ color: colors.light }}>Save</Text>

                                <Ionicons
                                    name='checkmark'
                                    color='#fff'
                                    size={20}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.cancel, { backgroundColor: colors.secondary }]}
                                activeOpacity={0.5}
                                onPress={() => handleCancelEdit(item)}
                            >
                                <Text  style={{ color: colors.light }}>Cancel</Text>

                                <Ionicons name='close' color='#fff' size={20} />
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : (
                    <View style={styles.right}>
                        <Text
                            style={[
                                styles.todoText,
                                item.isCompleted ? {
                                    color: colors.secondary,
                                    textDecorationLine: 'line-through',
                                } : {
                                    color: theme === 'dark' ? colors.light : colors.dark
                                }
                            ]}
                        >
                            {item.text}
                        </Text>

                        <View style={styles.actions}>
                            <TouchableOpacity
                                style={styles.edit}
                                activeOpacity={0.5}
                                onPress={() => handleEditTodo(item)}
                            >
                                <Ionicons
                                    name='pencil'
                                    color='#fff'
                                    size={20}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.delete}
                                activeOpacity={0.5}
                                onPress={() => handleDeleteTodo(item._id)}
                            >
                                <Ionicons name='trash' color='#fff' size={20} />
                            </TouchableOpacity>
                        </View>
                    </View>
                )} 
            </LinearGradient>
        );
    };

    return (
        <FlatList
            data={todos}
            renderItem={renderTodo}
            keyExtractor={(item) => item._id}
            contentContainerStyle={styles.todos}
            ListEmptyComponent={<NoTodosFound />}
            showsVerticalScrollIndicator={false}
        />
    );
}

const styles = StyleSheet.create({
    todos: {
        display: 'flex',
        flexDirection: 'column',
        rowGap: 10,
        flex: 1
    },

    todo: {
        padding: 20,
        borderRadius: 15,
        display: 'flex',
        flexDirection: 'row',
        columnGap: 20,
        alignItems: 'flex-start',
    },

    checkbox: {
        width: 30,
        height: 30,
        borderRadius: 100,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },

    right: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        rowGap: 10,
    },

    todoText: {
        color: '#fff',
        fontSize: 18,
    },

    actions: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        columnGap: 20,
    },

    edit: {
        backgroundColor: '#e18607',
        padding: 10,
        borderRadius: 100,
    },

    delete: {
        backgroundColor: '#ee3d41',
        padding: 10,
        borderRadius: 100,
    },

    updateTodoInputContainer: {
        paddingVertical: 5,
        paddingHorizontal: 20,
        borderWidth: 2,
        borderColor: '#aaa',
        borderRadius: 15,
        flex: 1,
    },

    editCtn: {
        display: 'flex',
        flexDirection: 'column',
        rowGap: 10,
    },

    updateTodoInput: {
        color: '#fff',
        flex: 1,
    },

    updateButtons: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        columnGap: 10,
    },

    save: {
        color: '#fff',
        fontWeight: 'bold',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        columnGap: 5,
        padding: 10,
        borderRadius: 10,
    },

    cancel: {
        backgroundColor: '#bbb',
        color: '#fff',
        fontWeight: 'bold',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        columnGap: 5,
        padding: 10,
        borderRadius: 10,
    },
});
