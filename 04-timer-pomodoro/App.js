import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, Vibration } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { s, opcoesStack, COR, VERMELHO } from './theme';

const Stack = createNativeStackNavigator();

const fmt = (seg) => {
  const m = String(Math.floor(seg / 60)).padStart(2, '0');
  const s = String(seg % 60).padStart(2, '0');
  return `${m}:${s}`;
};

function Timer({ navigation, foco, pausa }) {
  const [modo, setModo] = useState('foco');
  const [seg, setSeg] = useState(foco * 60);
  const [rodando, setRodando] = useState(false);
  const [ciclos, setCiclos] = useState(0);

  // Atualiza o tempo quando muda o modo ou as configurações (se estiver parado)
  useEffect(() => {
    if (!rodando) setSeg((modo === 'foco' ? foco : pausa) * 60);
  }, [foco, pausa, modo]);

  // Contagem regressiva
  useEffect(() => {
    if (!rodando) return;
    const id = setInterval(() => setSeg((x) => x - 1), 1000);
    return () => clearInterval(id);
  }, [rodando]);

  // Fim do ciclo
  useEffect(() => {
    if (seg <= 0) {
      Vibration.vibrate(800);
      setRodando(false);
      if (modo === 'foco') { setCiclos((c) => c + 1); setModo('pausa'); }
      else setModo('foco');
    }
  }, [seg]);

  const reiniciar = () => { setRodando(false); setSeg((modo === 'foco' ? foco : pausa) * 60); };

  return (
    <View style={[s.tela, s.centro]}>
      <Text style={s.grande}>{modo === 'foco' ? 'Hora de focar' : 'Hora da pausa'}</Text>
      <Text style={{ fontSize: 72, fontWeight: 'bold', color: modo === 'foco' ? VERMELHO : COR, marginVertical: 24 }}>{fmt(Math.max(seg, 0))}</Text>
      <Text style={s.rodape}>Ciclos concluídos: {ciclos}</Text>
      <View style={{ width: '100%' }}>
        <TouchableOpacity style={s.botaoCheio} onPress={() => setRodando(!rodando)}>
          <Text style={s.botaoTxt}>{rodando ? 'Pausar' : 'Iniciar'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.botaoSec} onPress={reiniciar}><Text style={s.botaoSecTxt}>Reiniciar</Text></TouchableOpacity>
        <TouchableOpacity style={s.botaoSec} onPress={() => navigation.navigate('Config')}>
          <Text style={s.botaoSecTxt}>Configurações</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Ajuste({ titulo, valor, onChange }) {
  return (
    <View style={s.card}>
      <Text style={[s.titulo, { flex: 1 }]}>{titulo}</Text>
      <TouchableOpacity style={s.botao} onPress={() => onChange(Math.max(1, valor - 1))}><Text style={s.botaoTxt}>−</Text></TouchableOpacity>
      <Text style={[s.titulo, { width: 56, textAlign: 'center' }]}>{valor} min</Text>
      <TouchableOpacity style={s.botao} onPress={() => onChange(Math.min(90, valor + 1))}><Text style={s.botaoTxt}>+</Text></TouchableOpacity>
    </View>
  );
}

function Config({ foco, setFoco, pausa, setPausa }) {
  return (
    <View style={s.tela}>
      <Ajuste titulo="Tempo de foco" valor={foco} onChange={setFoco} />
      <Ajuste titulo="Tempo de pausa" valor={pausa} onChange={setPausa} />
      <Text style={s.rodape}>As mudanças valem quando o timer estiver parado.</Text>
    </View>
  );
}

// Deixa o fundo do navegador transparente, para a imagem aparecer
const tema = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

export default function App() {
  const [foco, setFoco] = useState(25);
  const [pausa, setPausa] = useState(5);
  return (
    <ImageBackground source={require('./assets/fundo.jpg')} style={{ flex: 1 }} resizeMode="cover">
      <View style={{ flex: 1, backgroundColor: 'rgba(63,63,63,0.45)' }}>
        <NavigationContainer theme={tema}>
          <StatusBar style="light" />
          <Stack.Navigator screenOptions={opcoesStack}>
            <Stack.Screen name="Timer" options={{ title: 'Timer Pomodoro' }}>
              {(p) => <Timer {...p} foco={foco} pausa={pausa} />}
            </Stack.Screen>
            <Stack.Screen name="Config" options={{ title: 'Configurações' }}>
              {(p) => <Config {...p} foco={foco} setFoco={setFoco} pausa={pausa} setPausa={setPausa} />}
            </Stack.Screen>
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </ImageBackground>
  );
}