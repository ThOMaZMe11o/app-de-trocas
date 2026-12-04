import { StyleSheet, Image, ScrollView } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Input } from '@/components/input';

export default function LoginScreen() {


    return (
        <ScrollView>
            <ThemedView style={styles.container}>
                <ThemedText type="title" style={styles.title}>
                    Faça login
                </ThemedText>
                <ThemedText type="subtitle" style={styles.subtitle}>
                    Acesse sua conta para continuar.
                </ThemedText>
                <ThemedView style={styles.inputContainer}>
                    <Input placeholder="Email" keyboardType="email-address" />
                    <Input placeholder="Senha" secureTextEntry />
                </ThemedView>
            </ThemedView>
        </ScrollView> 
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 32,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 64,
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
    },
    inputContainer: {
        marginTop: 32,
        gap: 16,
    },
});