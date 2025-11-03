import { Text, View, StyleSheet } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import useTheme from '@/app/features/theme/useTheme';

export default function Title() {
    const { theme, colors } = useTheme();

    return (
        <View style={styles.titleContainer}>

            <View style={[styles.iconContainer, { backgroundColor: colors.primary }]}>

                <Ionicons name='settings-sharp' color='#fff' size={40}  />

            </View>

            <Text 
                style={[styles.title, 
                { color: theme === 'light' ? colors.dark : colors.light
                }]}
            >
                Settings
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: 20,
    },

    iconContainer: {
        padding: 15,
        borderRadius: 20
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold'
    }
});