import { useRef } from 'react';
import { Animated, TouchableOpacity } from 'react-native';

export default function ToggleSwitch({ isOn, onToggle, activeColor }: 
    { isOn: boolean, onToggle: (bool: boolean) => void, activeColor: string }) {
        
    const position = useRef(new Animated.Value(isOn ? 30 : 0)).current;

    const toggle = () => {
        Animated.timing(position, {
            toValue: isOn ? 0 : 30,
            duration: 300,
            useNativeDriver: false,
        }).start();

        onToggle(!isOn);
    };

    return (
        <TouchableOpacity
            onPress={toggle}
            style={{
                width: 60,
                height: 30,
                borderRadius: 100,
                backgroundColor: isOn ? activeColor : '#999',
                justifyContent: 'center',
            }}
        >
            <Animated.View
                style={{
                    backgroundColor: '#fff',
                    width: 30,
                    height: 30,
                    borderRadius: 100,
                    position: 'absolute',
                    left: position,
                }}
            />
        </TouchableOpacity>
    );
}