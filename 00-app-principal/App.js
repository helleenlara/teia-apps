import React from 'react';
import { ImageBackground, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Menu from './src/Menu';
import TarefasApp from './src/apps/TarefasApp';
import CepApp from './src/apps/CepApp';
import MoedasApp from './src/apps/MoedasApp';
import PomodoroApp from './src/apps/PomodoroApp';
import SenhasApp from './src/apps/SenhasApp';

const Stack = createNativeStackNavigator();

// Deixa o fundo do navegador transparente, para a imagem aparecer
const tema = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <ImageBackground source={require('./assets/fundo.jpg')} style={{ flex: 1 }} resizeMode="cover">
        <View style={{ flex: 1, backgroundColor: 'rgba(63,63,63,0.45)' }}>
          <NavigationContainer theme={tema}>
            <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }}>
              <Stack.Screen name="Menu" component={Menu} />
              <Stack.Screen name="Tarefas" component={TarefasApp} />
              <Stack.Screen name="Cep" component={CepApp} />
              <Stack.Screen name="Moedas" component={MoedasApp} />
              <Stack.Screen name="Pomodoro" component={PomodoroApp} />
              <Stack.Screen name="Senhas" component={SenhasApp} />
            </Stack.Navigator>
          </NavigationContainer>
        </View>
      </ImageBackground>
    </SafeAreaProvider>
  );
}