import { StyleSheet, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { reset } from 'expo-router/build/react-navigation/routers/CommonActions.js';

type ButtonProps = TouchableOpacityProps & {
    label: string;
}

export function Button({ label, ...reset }: ButtonProps) {

    return (
        <TouchableOpacity style={styles.container} {...reset}>
            <ThemedText style={styles.label}>
            {label}
            </ThemedText>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 48,
        backgroundColor: '#007AFF',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});