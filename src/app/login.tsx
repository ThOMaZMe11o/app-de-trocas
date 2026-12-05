import { Pressable, StyleSheet, Image, ScrollView } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Input } from '@/components/input';
import { colors } from '@/constants/colors';
import { useState } from 'react';

export default function LoginScreen() {
// setando o useState para reconhecer a etapa da autenticação
const [etapa, setEtapa] = useState<'email' | 'senha'>('email');
const [email, setEmail] = useState('');
const [senha, setSenha] = useState('');

// Se pedir senha vai aparecer o input de senha
const pedindoSenha = etapa === 'senha';

function handleContinuar() {
    // se etapa for email e já tiver recebido, vai setar a etapa como senha
    if (etapa === 'email' && email.trim()) {
        setEtapa('senha')
    }
}

    return (
        <ScrollView keyboardShouldPersistTaps='handled'>
            <ThemedView style={styles.container}>
                <ThemedView style={styles.hero} />

                <ThemedView style={styles.form}>
                    <Input style={styles.input} 
                    key={etapa} 
                    // pedindo senha então digite sua senha senão digite seu email
                    placeholder={pedindoSenha ? 'Digite sua senha' : 'Digite seu e-mail'} 
                    placeholderTextColor="gray" 
                    value={pedindoSenha ? senha : email}
                    onChangeText={pedindoSenha ? setSenha : setEmail}
                    keyboardType={pedindoSenha ? 'default' : 'email-address'}
                    autoComplete={pedindoSenha ? 'current-password': 'email'}
                    autoCapitalize="none"
                    secureTextEntry={pedindoSenha}
                    />

                    <Pressable onPress={handleContinuar} style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
                      <ThemedText style={styles.primaryButtonText}>Continuar</ThemedText>
                    </Pressable>

                    <ThemedText style={styles.divider}>ou</ThemedText>

                    <Pressable style={({ pressed }) => [styles.googleButton, pressed && styles.pressed]}>
                        <Image source={require('@/assets/images/tabIcons/googleIcon.png')} style={styles.googleIcon} />
                        <ThemedText style={styles.googleButtonText}>Continuar com Google</ThemedText>
                    </Pressable>
                
                </ThemedView>
            </ThemedView>
        </ScrollView> 
    );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  hero: {
    height: '176%',
    backgroundColor: colors.royalAzure,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  form: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 40,
    gap: 12,
  },
  input: {
    height: 56,
    backgroundColor: colors.dustGray,
    borderRadius: 16,
    paddingHorizontal: 24,
    fontSize: 14,
    fontWeight: '500',
    color: colors.black,
  },
  primaryButton: {
    height: 56,
    backgroundColor: colors.white,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.black,
  },
  divider: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.dustGray,
    textAlign: 'center',
    marginVertical: 12,
  },
  googleButton: {
    height: 56,
    backgroundColor: '#161616',
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  googleButtonText: {
    fontSize: 14,
    color: colors.dustGray,
  },
  googleIcon: {
    width: 20,
    height: 20,
  },
  pressed: {
    opacity: 0.8,
  },
});