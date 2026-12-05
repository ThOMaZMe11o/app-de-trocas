import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Calendar, type CalendarProps, type DateData } from 'react-native-calendars';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { colors } from '@/constants/colors';

const tipos = {
  normal: { nome: 'Trabalho normal', cor: colors.royalAzure },
  colega: { nome: 'Trabalho para colega', cor: colors.amberGlow },
  folga: { nome: 'Folga por troca ou day off', cor: colors.StrongCyan },
  ferias: { nome: 'Férias', cor: colors.racingRed },
};

type Tipo = keyof typeof tipos;
// typeof tipo pega o formato do objeto
// keyof typeof tipos pega as chaves do objeto

// Partial<...> permite que uma data esteja ausente 
const escala: Partial<Record<string, Tipo>> = {
  '2026-12-02': 'normal',
  '2026-12-04': 'normal',
  '2026-12-06': 'normal',
  '2026-12-08': 'normal',
  '2026-12-10': 'normal',
  '2026-12-12': 'folga',
  '2026-12-13': 'colega',
  '2026-12-14': 'normal',
  '2026-12-16': 'normal',
  '2026-12-18': 'folga',
  '2026-12-20': 'normal',
  '2026-12-22': 'normal',
  '2026-12-23': 'colega',
  '2026-12-24': 'normal',
  '2026-12-25': 'colega',
  '2026-12-26': 'normal',
  '2026-12-28': 'normal',
  '2026-12-30': 'normal',
};

const meses = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const semana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

type CabecalhoProps = {
  month: Pick<Date, 'getMonth' | 'getFullYear'>; // precisamos apenas do mês e do ano
  addMonth: (quantidade: number) => void; // função para adicionar ou subtrair meses, ou seja as setinhas
};

function Cabecalho({ month, addMonth }: CabecalhoProps) {
  return (
    <>
      <ThemedView style={styles.navegacao}>
        <Pressable
          style={styles.seta}
          accessibilityRole="button"
          accessibilityLabel="Mês anterior"
          onPress={() => addMonth(-1)} // diminui o mês em 1
        >
          <ThemedText style={styles.simbolo}>‹</ThemedText>
        </Pressable>

        <ThemedText style={styles.mes}>
          {meses[month.getMonth()]} {month.getFullYear()} 
        </ThemedText>

        <Pressable
          style={styles.seta}
          accessibilityRole="button"
          accessibilityLabel="Próximo mês"
          onPress={() => addMonth(1)} // aumenta o mês em 1
        >
          <ThemedText style={styles.simbolo}>›</ThemedText  >
        </Pressable>
      </ThemedView>

      <ThemedView style={styles.semana}>
        {semana.map((letra, indice) => (
          <ThemedView key={indice} style={[styles.celula, styles.diaDaSemana]}>
            <ThemedText style={styles.texto}>{letra}</ThemedText>
          </ThemedView>
        ))}
      </ThemedView>
    </>
  );
}

// Componente para renderizar cada dia do calendário
const Dia: NonNullable<CalendarProps['dayComponent']> = ({ date, marking, onPress }) => {
  if (!date) return null; // retorna null se a data não estiver disponível

  const tipo = escala[date.dateString]; // busca a data no mapa para encontrar o tipo de evento
  const evento = tipo ? tipos[tipo] : undefined; // busca o evento correspondente ao tipo encontrado
  const selecionado = !!marking?.selected;
  const textoEscuro = tipo === 'colega' || tipo === 'folga';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: selecionado }}
      accessibilityLabel={`${date.day}, ${evento?.nome ?? 'Sem evento'}`}
      onPress={() => onPress?.(date)}
      style={[
        styles.celula,
        evento && { backgroundColor: evento.cor },
        selecionado && styles.selecionado,
      ]}
    >
      <ThemedText style={[styles.texto, textoEscuro && styles.textoEscuro]}>
        {date.day}
      </ThemedText>
    </Pressable>
  );
};

export function ScaleCalendar() {
  const [dia, setDia] = useState<DateData | null>(null);
  const tipo = dia ? escala[dia.dateString] : undefined;

  return (
    <ThemedView>
      <ThemedView style={styles.legenda}>
        {Object.entries(tipos).map(([chave, evento]) => (
          <ThemedView key={chave} style={styles.item}>
            <ThemedView style={[styles.cor, { backgroundColor: evento.cor }]} />
            <ThemedText style={styles.textoLegenda}>{evento.nome}</ThemedText>
          </ThemedView>
        ))}
      </ThemedView>

      <ThemedView style={styles.cartao}>
        <Calendar
          initialDate="2026-12-01"
          hideExtraDays
          customHeader={Cabecalho}
          dayComponent={Dia}
          onDayPress={setDia}
          onMonthChange={() => setDia(null)}
          markedDates={dia ? { [dia.dateString]: { selected: true } } : undefined}
          theme={{ calendarBackground: 'transparent', weekVerticalMargin: 2 }}
          style={styles.calendario}
        />

        <ThemedText style={styles.detalhe}>
          {dia
            ? `${dia.day}/${dia.month} · ${tipo ? tipos[tipo].nome : 'Sem evento'}`
            : 'Toque num dia para ver o detalhe'}
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const fundoCelula = '#202020';

const styles = StyleSheet.create({
  legenda: {
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    columnGap: 12, 
    rowGap: 6, 
    marginBottom: 12,
},
  item: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6 
},
  cor: { 
    width: 20, 
    height: 20, 
    borderRadius: 4,
    marginTop: 12,
},
  textoLegenda: { 
    fontSize: 16, 
    lineHeight: 16,
    marginTop: 16, 
},
  cartao: { 
    backgroundColor: '#171717', 
    borderRadius: 20, 
    padding: 12, 
    marginHorizontal: -2,
    marginTop: 12, 
},
  calendario: { 
    paddingLeft: 0, 
    paddingRight: 0
},
  navegacao: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginHorizontal: 2, 
    marginBottom: 4,
    backgroundColor: 'transparent',
},
  mes: { 
    color: colors.dustGray, 
    fontSize: 20, 
    fontWeight: '800' 
},
  seta: {
    width: 45, 
    height: 50, 
    borderRadius: 10, 
    backgroundColor: fundoCelula,
    alignItems: 'center', 
    justifyContent: 'center',
},
  simbolo: { 
    color: colors.white, 
    fontSize: 28, 
    lineHeight: 30,
},
  semana: { 
    flexDirection: 'row',
    backgroundColor: 'transparent',
    marginBottom: 2, 
},
  diaDaSemana: { 
    flex: 1 
},
  celula: {
    height: 45, 
    alignSelf: 'stretch', 
    marginHorizontal: 2, 
    borderRadius: 10,
    borderWidth: 2, 
    borderColor: 'transparent', 
    backgroundColor: fundoCelula,
    alignItems: 'center', 
    justifyContent: 'center',
},
  selecionado: { 
    borderColor: colors.white 
},
  texto: { 
    color: colors.dustGray, 
    fontSize: 16 
},
  textoEscuro: { 
    color: colors.black 
},
  detalhe: {
    color: colors.dustGray, 
    backgroundColor: fundoCelula, 
    textAlign: 'center',
    fontSize: 16, 
    paddingVertical: 11, 
    marginHorizontal: 2, 
    marginTop: 4, 
    borderRadius: 10,
}});