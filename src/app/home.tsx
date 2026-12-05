import { StyleSheet, Image } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { colors } from '@/constants/colors';
import { ScaleCalendar } from '@/components/scale-calendar';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <Image source={require('@/assets/images/tabIcons/swaper-s-logo.png')} style={styles.logo} />
        <Image source={require('@/assets/images/my-photo-image.jpg')} style={styles.image} />
      </ThemedView>

      <ThemedView>
        <ThemedText style={styles.title}>Minha escala de trocas</ThemedText>
        <ThemedText style={styles.subtitle}>Trabalho 12x36. Anote cada troca e o calendário se ajusta sozinho.</ThemedText>
        <ThemedText style={styles.subtitle}>Adicione day offs, trocas e férias para organizar melhor sua rotina e não deixar faltar nada.</ThemedText>
      </ThemedView>
      
      <ScaleCalendar />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    width: '100%',
    marginBottom: 20,
    marginTop: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    width: 48,
    height: 48,
  },
  image: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
    marginBottom: 10,
    color: colors.dustGray,
  }
});