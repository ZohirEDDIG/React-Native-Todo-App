import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import useTheme from '@/app/features/theme/useTheme';

export default function LoadingSpinner() {
    const { colors } = useTheme();

    return (
        <View style={styles.loadingSpinnerContainer}>

            <ActivityIndicator color={colors.primary} size='large' />

            <Text style={styles.loadingSpinnerText}>Loading your todos...</Text>

        </View>
    );
}

const styles = StyleSheet.create({
    loadingSpinnerContainer: {
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        rowGap: 10,
    },

    loadingSpinnerText: {
        color: '#aaa',
    },
});
