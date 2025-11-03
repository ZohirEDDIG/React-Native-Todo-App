import { View, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LinearGradient } from 'expo-linear-gradient';

import { Title, ProgressStats, Preferences, DangerZone } from '../components/settings';

import useTheme from '../features/theme/useTheme';

export default function Settings() {
    const { colors } = useTheme();

    return (
        <LinearGradient 
            colors={[colors.themeTertiary, colors.themePrimary]} 
            style={styles.linearGradient}>
            
            <SafeAreaView 
                edges={['top']}
                style={styles.safaAreaView}>
                
                <ScrollView 
                    showsVerticalScrollIndicator={false}
                    style={styles.scrollView}> 


                    <View 
                        style={styles.view}
                    >

                        <Title />

                        <ProgressStats />
                        
                        <Preferences />

                        <DangerZone /> 

                    </View>

                </ScrollView>

            </SafeAreaView>

        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    linearGradient: {        
        flex: 1,
        backgroundColor: 'red'
    },

    safaAreaView: {
        flex: 1,
    },

    scrollView: {
        flex: 1,
    },

    view: {
        paddingVertical: 50,      
        paddingHorizontal: 25,   
        rowGap: 25,
    }
});