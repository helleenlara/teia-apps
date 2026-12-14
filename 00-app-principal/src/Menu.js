import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COR, VERMELHO, VINHO, CINZA_ESCURO, CINZA_CLARO } from './theme';

const TITULO = '🕸 Teia de Apps';
const EQUIPE = ['Evelyn Teles', 'Lara Hellen Marques', 'Rafaela Lembrança'];

const APPS = [
  { rota: 'Tarefas', icone: 'checkbox-outline', nome: 'Lista de Tarefas', desc: 'Crie, conclua e edite tarefas' },
  { rota: 'Cep', icone: 'location-outline', nome: 'Buscador de CEP', desc: 'Encontre um endereço pelo CEP' },
  { rota: 'Moedas', icone: 'swap-horizontal-outline', nome: 'Conversor de Moedas', desc: 'Real, dólar e euro' },
  { rota: 'Pomodoro', icone: 'timer-outline', nome: 'Timer Pomodoro', desc: 'Ciclos de foco e pausa' },
  { rota: 'Senhas', icone: 'key-outline', nome: 'Gerador de Senhas', desc: 'Gere e copie senhas fortes' },
];

export default function Menu({ navigation }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <StatusBar style="light" />

      <View
        style={{
          backgroundColor: COR,
          paddingTop: insets.top + 16,
          paddingBottom: 20,
          paddingHorizontal: 16,
          borderBottomWidth: 4,
          borderBottomColor: VINHO,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>{TITULO}</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {APPS.map((a) => (
          <TouchableOpacity
            key={a.rota}
            onPress={() => navigation.navigate(a.rota)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#fff',
              borderRadius: 8,
              padding: 14,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: CINZA_CLARO,
              borderLeftWidth: 5,
              borderLeftColor: VERMELHO,
            }}
          >
            <Ionicons name={a.icone} size={26} color={COR} />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: CINZA_ESCURO }}>{a.nome}</Text>
              <Text style={{ fontSize: 13, color: CINZA_ESCURO, marginTop: 2 }}>{a.desc}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={CINZA_ESCURO} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text
        style={{
          textAlign: 'center',
          color: CINZA_CLARO,
          fontSize: 12,
          marginBottom: insets.bottom + 12,
          paddingHorizontal: 16,
          textShadowColor: 'rgba(0,0,0,0.6)',
          textShadowRadius: 3,
          textShadowOffset: { width: 0, height: 1 },
        }}
      >
        {EQUIPE.join('  •  ')}
      </Text>
    </View>
  );
}