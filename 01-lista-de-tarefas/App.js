import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, ImageBackground } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { s, opcoesStack } from './theme';

const Stack = createNativeStackNavigator();
const CHAVE = '@lista_tarefas';

function Lista({ navigation, tarefas, setTarefas }) {
  const [texto, setTexto] = useState('');

  const adicionar = () => {
    if (!texto.trim()) return;
    setTarefas([{ id: Date.now().toString(), titulo: texto.trim(), feita: false }, ...tarefas]);
    setTexto('');
  };
  const alternar = (id) =>
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, feita: !t.feita } : t)));

  return (
    <View style={s.tela}>
      <View style={s.linha}>
        <TextInput style={s.input} placeholder="Nova tarefa..." value={texto}
          onChangeText={setTexto} onSubmitEditing={adicionar} />
        <TouchableOpacity style={s.botao} onPress={adicionar}>
          <Text style={s.botaoTxt}>+</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={tarefas}
        keyExtractor={(t) => t.id}
        ListEmptyComponent={<Text style={s.vazio}>Nenhuma tarefa ainda.</Text>}
        renderItem={({ item }) => (
          <View style={s.card}>
            <TouchableOpacity style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }} onPress={() => alternar(item.id)}>
              <View style={[s.check, item.feita && s.checkOn]} />
              <Text style={[s.titulo, item.feita && { textDecorationLine: 'line-through', opacity: 0.5 }]}>
                {item.titulo}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Editar', { id: item.id })}>
              <Text style={s.link}>Editar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <Text style={s.rodape}>{tarefas.filter((t) => t.feita).length} de {tarefas.length} concluídas</Text>
    </View>
  );
}

function Editar({ route, navigation, tarefas, setTarefas }) {
  const tarefa = tarefas.find((t) => t.id === route.params.id);
  const [titulo, setTitulo] = useState(tarefa ? tarefa.titulo : '');
  if (!tarefa) return null;

  const salvar = () => {
    if (!titulo.trim()) return;
    setTarefas(tarefas.map((t) => (t.id === tarefa.id ? { ...t, titulo: titulo.trim() } : t)));
    navigation.goBack();
  };
  const excluir = () => {
    setTarefas(tarefas.filter((t) => t.id !== tarefa.id));
    navigation.goBack();
  };

  return (
    <View style={s.tela}>
      <Text style={s.label}>Título da tarefa</Text>
      <TextInput style={[s.input, { flex: 0 }]} value={titulo} onChangeText={setTitulo} />
      <TouchableOpacity style={s.botaoCheio} onPress={salvar}><Text style={s.botaoTxt}>Salvar</Text></TouchableOpacity>
      <TouchableOpacity style={s.botaoSec} onPress={excluir}><Text style={s.botaoSecTxt}>Excluir</Text></TouchableOpacity>
    </View>
  );
}

// Deixa o fundo do navegador transparente, para a imagem aparecer
const tema = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: 'transparent' },
};

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(CHAVE)
      .then((v) => { if (v) setTarefas(JSON.parse(v)); })
      .finally(() => setCarregado(true));
  }, []);
  useEffect(() => {
    if (carregado) AsyncStorage.setItem(CHAVE, JSON.stringify(tarefas));
  }, [tarefas, carregado]);

  return (
    <ImageBackground source={require('./assets/fundo.jpg')} style={{ flex: 1 }} resizeMode="cover">
      <View style={{ flex: 1, backgroundColor: 'rgba(63,63,63,0.45)' }}>
        <NavigationContainer theme={tema}>
          <StatusBar style="light" />
          <Stack.Navigator screenOptions={opcoesStack}>
            <Stack.Screen name="Lista" options={{ title: 'Lista de Tarefas' }}>
              {(p) => <Lista {...p} tarefas={tarefas} setTarefas={setTarefas} />}
            </Stack.Screen>
            <Stack.Screen name="Editar" options={{ title: 'Editar tarefa' }}>
              {(p) => <Editar {...p} tarefas={tarefas} setTarefas={setTarefas} />}
            </Stack.Screen>
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </ImageBackground>
  );
}