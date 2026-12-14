import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ImageBackground, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { s, opcoesStack, CINZA_ESCURO } from './theme';

const Stack = createNativeStackNavigator();

function Busca({ navigation }) {
  const [cep, setCep] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  const buscar = async () => {
    const limpo = cep.replace(/\D/g, '');
    if (limpo.length !== 8) { setErro('Digite um CEP com 8 números.'); return; }
    setErro('');
    setCarregando(true);
    try {
      const resp = await fetch(`https://viacep.com.br/ws/${limpo}/json/`);
      const dados = await resp.json();
      if (dados.erro) setErro('CEP não encontrado.');
      else navigation.navigate('Resultado', { dados });
    } catch (e) {
      setErro('Falha de conexão. Verifique a internet.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <View style={s.tela}>
      <Text style={s.label}>CEP</Text>
      <TextInput style={[s.input, { flex: 0 }]} placeholder="Ex.: 40015970" keyboardType="number-pad"
        maxLength={9} value={cep} onChangeText={setCep} onSubmitEditing={buscar} />
      <TouchableOpacity style={s.botaoCheio} onPress={buscar} disabled={carregando}>
        {carregando ? <ActivityIndicator color="#fff" /> : <Text style={s.botaoTxt}>Buscar</Text>}
      </TouchableOpacity>
      {!!erro && <Text style={s.erro}>{erro}</Text>}
    </View>
  );
}

function Campo({ nome, valor }) {
  return (
    <View style={[s.card, { flexDirection: 'column', alignItems: 'flex-start' }]}>
      <Text style={{ color: CINZA_ESCURO, fontSize: 12 }}>{nome}</Text>
      <Text style={s.titulo}>{valor || '—'}</Text>
    </View>
  );
}

function Resultado({ route }) {
  const d = route.params.dados;
  return (
    <View style={s.tela}>
      <Campo nome="CEP" valor={d.cep} />
      <Campo nome="Logradouro" valor={d.logradouro} />
      <Campo nome="Bairro" valor={d.bairro} />
      <Campo nome="Cidade / UF" valor={`${d.localidade} / ${d.uf}`} />
    </View>
  );
}

// Deixa o fundo do navegador transparente, para a imagem aparecer
const tema = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

export default function App() {
  return (
    <ImageBackground source={require('./assets/fundo.jpg')} style={{ flex: 1 }} resizeMode="cover">
      <View style={{ flex: 1, backgroundColor: 'rgba(63,63,63,0.45)' }}>
        <NavigationContainer theme={tema}>
          <StatusBar style="light" />
          <Stack.Navigator screenOptions={opcoesStack}>
            <Stack.Screen name="Busca" component={Busca} options={{ title: 'Buscador de CEP' }} />
            <Stack.Screen name="Resultado" component={Resultado} options={{ title: 'Endereço' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </ImageBackground>
  );
}