import { StyleSheet, Image, ScrollView } from 'react-native';
import { useState } from 'react';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { colors } from '@/constants/colors';
import { Input } from '@/components/input';
import { Button } from '@/components/button';


export default function ProfileScreen() {
const [editando, setEditando] = useState(false);

const [perfil, setPerfil] = useState({
  nome: 'Thomaz Feitosa de Mello',
  email: 'thomaz.mello@atave.com.br',
  empresa: 'ALTAVE',
  cargo: 'Desenvolvedor de Software Júnior',
  turno: 'Noturno',
});

  return (
    <ScrollView keyboardShouldPersistTaps='handled'>
        <ThemedView style={styles.container}>
            <ThemedView style={styles.wallpaper} />

            <ThemedView style={styles.perfil}>
                <Image source={require('@/assets/images/my-photo-image.jpg')} style={styles.image} />
                <ThemedView>
                    <ThemedText style={styles.title}>{perfil.nome}</ThemedText>
                    <ThemedText style={styles.subtitle}>{perfil.email}</ThemedText>
                </ThemedView>
                
            </ThemedView>
            
                <ThemedView style={styles.hero}>
                    
                    <Input style={[styles.inputEmail, styles.input]} 
                    placeholder={perfil.email}
                    value={perfil.email}
                    editable={editando}
                    onChangeText={(text) => setPerfil({ ...perfil, email: text })}
                    >

                    </Input>
                    <Input style={[styles.inputEmpresa, styles.input]} 
                    placeholder={perfil.empresa}
                    value={perfil.empresa}
                    editable={editando}
                    onChangeText={(text) => setPerfil({ ...perfil, empresa: text })}
                    >

                    </Input>
                    <Input style={[styles.inputCargo, styles.input]} 
                    placeholder={perfil.cargo}
                    value={perfil.cargo}
                    editable={editando}
                    onChangeText={(text) => setPerfil({ ...perfil, cargo: text })}
                    >

                    </Input>
                    <Input style={[styles.inputTurno, styles.input]} 
                    placeholder={perfil.turno}
                    value={perfil.turno}
                    editable={editando}
                    onChangeText={(text) => setPerfil({ ...perfil, turno: text })}
                    >

                    </Input>

                    <Button 
                    style={styles.button}
                    label={editando ? 'Concluir edição' : 'Atualizar informações'}
                    onPress={() => setEditando((atual) => !atual)}
                    />
                </ThemedView>
        </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wallpaper: {
    width: '100%',
    height: '80%',
    backgroundColor: colors.royalAzure,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    marginBottom: 20,
  },
  perfil: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    lineHeight: 20,
    fontWeight: '800',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
    color: colors.dustGray,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 100,
    marginBottom: 12,
    marginRight: 20,
  },
  hero: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    marginTop: 12,
    width: 300,
    height: 48,
    backgroundColor: '#151515',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    color: colors.white,
  },
  inputName: {},
  inputEmail: {},
  inputEmpresa: {},
  inputCargo: {},
  inputTurno: {},
  button: {
    marginTop: 20,
    width: 300,
    height: 48,
    backgroundColor: colors.royalAzure,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
