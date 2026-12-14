import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, ImageBackground, Switch } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Clipboard from 'expo-clipboard';
import * as Crypto from 'expo-crypto';
import { s, opcoesStack, COR, CINZA_CLARO } from './theme';

const Stack = createNativeStackNavigator();

const GRUPOS = {
  minusculas: 'abcdefghijklmnopqrstuvwxyz',
  maiusculas: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  numeros: '0123456789',
  simbolos: '!@#$%&*?-_+=',
};

// Sorteia um número de 0 a max-1 usando fonte aleatória segura
const sorteio = (max) => Crypto.getRandomValues(new Uint32Array(1))[0] % max;

function gerarSenha(tamanho, opcoes) {
  const grupos = Object.keys(GRUPOS).filter((g) => opcoes[g]);
  if (grupos.length === 0) return '';
  const todos = grupos.map((g) => GRUPOS[g]).join('');
  // garante pelo menos 1 caractere de cada tipo escolhido
  const chars = grupos.map((g) => GRUPOS[g][sorteio(GRUPOS[g].length)]);
  while (chars.length < tamanho) chars.push(todos[sorteio(todos.length)]);
  // embaralha (Fisher-Yates)
  for (let i = chars.length - 1; i > 0; i--) {
    const j = sorteio(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.slice(0, tamanho).join('');
}

function Gerador({ navigation, historico, setHistorico }) {
  const [tamanho, setTamanho] = useState(12);
  const [opcoes, setOpcoes] = useState({ minusculas: true, maiusculas: true, numeros: true, simbolos: false });
  const [senha, setSenha] = useState('');
  const [aviso, setAviso] = useState('');

  const gerar = () => {
    const nova = gerarSenha(Math.max(tamanho, 4), opcoes);
    if (!nova) { setAviso('Escolha pelo menos um tipo de caractere.'); return; }
    setAviso('');
    setSenha(nova);
    setHistorico([nova, ...historico]);
  };
  const copiar = async () => {
    if (!senha) return;
    await Clipboard.setStringAsync(senha);
    setAviso('Senha copiada!');
  };
  const nomes = { minusculas: 'Letras minúsculas', maiusculas: 'Letras maiúsculas', numeros: 'Números', simbolos: 'Símbolos' };

  return (
    <View style={s.tela}>
      <View style={[s.card, { justifyContent: 'center', minHeight: 70 }]}>
        <Text selectable style={[s.grande, { marginVertical: 0 }]}>{senha || 'Toque em "Gerar senha"'}</Text>
      </View>
      <View style={s.card}>
        <Text style={[s.titulo, { flex: 1 }]}>Tamanho: {tamanho}</Text>
        <TouchableOpacity style={s.botao} onPress={() => setTamanho(Math.max(4, tamanho - 1))}><Text style={s.botaoTxt}>−</Text></TouchableOpacity>
        <TouchableOpacity style={s.botao} onPress={() => setTamanho(Math.min(32, tamanho + 1))}><Text style={s.botaoTxt}>+</Text></TouchableOpacity>
      </View>
      {Object.keys(nomes).map((k) => (
        <View key={k} style={s.card}>
          <Text style={[s.titulo, { flex: 1 }]}>{nomes[k]}</Text>
          <Switch value={opcoes[k]} onValueChange={(v) => setOpcoes({ ...opcoes, [k]: v })} trackColor={{ false: CINZA_CLARO, true: COR }} />
        </View>
      ))}
      <TouchableOpacity style={s.botaoCheio} onPress={gerar}><Text style={s.botaoTxt}>Gerar senha</Text></TouchableOpacity>
      <TouchableOpacity style={s.botaoSec} onPress={copiar}><Text style={s.botaoSecTxt}>Copiar</Text></TouchableOpacity>
      <TouchableOpacity style={s.botaoSec} onPress={() => navigation.navigate('Historico')}>
        <Text style={s.botaoSecTxt}>Histórico ({historico.length})</Text>
      </TouchableOpacity>
      {!!aviso && <Text style={s.erro}>{aviso}</Text>}
    </View>
  );
}

function Historico({ historico, setHistorico }) {
  return (
    <View style={s.tela}>
      <FlatList data={historico} keyExtractor={(_, i) => String(i)}
        ListEmptyComponent={<Text style={s.vazio}>Nenhuma senha gerada ainda.</Text>}
        renderItem={({ item }) => (
          <View style={s.card}>
            <Text selectable style={[s.titulo, { flex: 1 }]}>{item}</Text>
            <TouchableOpacity onPress={() => Clipboard.setStringAsync(item)}><Text style={s.link}>Copiar</Text></TouchableOpacity>
          </View>
        )} />
      {historico.length > 0 && (
        <TouchableOpacity style={s.botaoSec} onPress={() => setHistorico([])}><Text style={s.botaoSecTxt}>Limpar histórico</Text></TouchableOpacity>
      )}
    </View>
  );
}

// Deixa o fundo do navegador transparente, para a imagem aparecer
const tema = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

export default function App() {
  const [historico, setHistorico] = useState([]);
  return (
    <ImageBackground source={require('./assets/fundo.jpg')} style={{ flex: 1 }} resizeMode="cover">
      <View style={{ flex: 1, backgroundColor: 'rgba(63,63,63,0.45)' }}>
        <NavigationContainer theme={tema}>
          <StatusBar style="light" />
          <Stack.Navigator screenOptions={opcoesStack}>
            <Stack.Screen name="Gerador" options={{ title: 'Gerador de Senhas' }}>
              {(p) => <Gerador {...p} historico={historico} setHistorico={setHistorico} />}
            </Stack.Screen>
            <Stack.Screen name="Historico" options={{ title: 'Histórico' }}>
              {(p) => <Historico {...p} historico={historico} setHistorico={setHistorico} />}
            </Stack.Screen>
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </ImageBackground>
  );
}