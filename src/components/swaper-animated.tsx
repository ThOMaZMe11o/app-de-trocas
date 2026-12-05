import { View } from 'react-native';
import Animated from 'react-native-reanimated';

const letras = [
  require('@/assets/images/tabIcons/swaper-s-icon.png'),
  require('@/assets/images/tabIcons/swaper-w-icon.png'),
  require('@/assets/images/tabIcons/swaper-a-icon.png'),
  require('@/assets/images/tabIcons/swaper-p-icon.png'),
  require('@/assets/images/tabIcons/swaper-e-icon.png'),
  require('@/assets/images/tabIcons/swaper-r-icon.png'),
];

export function SwaperLogo() {
  return (
    <View style={{ flexDirection: 'row' }}>
      {letras.map((imagem, indice) => (
        <Animated.Image
          key={indice}
          source={imagem}
          style={{
            width: 50,
            height: 50,
            animationName: {
              from: { transform: [{ translateY: 0 }] },
              to: { transform: [{ translateY: -24 }] },
            },
            animationDuration: 400,
            animationTimingFunction: 'ease-in-out',
            animationDirection: 'alternate',
            animationIterationCount: 'infinite',
            animationDelay: -indice * 70,
          }}
        />
      ))}
    </View>
  );
}