import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { s, COR, VERMELHO, opcoesStack, primeira } from '../theme';

const Stack = createNativeStackNavigator();

const MOEDAS = ['BRL', 'USD', 'EUR'];

function Chips({ valor, onChange }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {MOEDAS.map((m) => (
        <TouchableOpacity key={m} onPress={() => onChange(m)}
          style={{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, marginRight: 6, marginBottom: 6,
            backgroundColor: valor === m ? VERMELHO : '#fff', borderWidth: 1, borderColor: VERMELHO }}>
          <Text style={{ color: valor === m ? '#fff' : VERMELHO, fontWeight: 'bold' }}>{m}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function Conversor({ navigation, historico, setHistorico }) {
  const [valor, setValor] = useState('');
  const [de, setDe] = useState('USD');
  const [para, setPara] = useState('BRL');
  const [resultado, setResultado] = useState('');
  const [erro, setErro] = useState('');

  const converter = async () => {
    const n = parseFloat(valor.replace(',', '.'));
    if (isNaN(n)) { setErro('Digite um valor válido.'); return; }
    setErro('');
    try {
      const resp = await fetch(`https://open.er-api.com/v6/latest/${de}`);
      const dados = await resp.json();
      const taxa = dados.rates[para];
      const total = (n * taxa).toFixed(2);
      const texto = `${n.toFixed(2)} ${de} = ${total} ${para}`;
      setResultado(texto);
      setHistorico([texto, ...historico]);
    } catch (e) {
      setErro('Não foi possível obter a cotação. Verifique a internet.');
    }
  };

  return (
    <View style={s.tela}>
      <Text style={s.label}>Valor</Text>
      <TextInput style={[s.input, { flex: 0 }]} placeholder="0,00" keyboardType="decimal-pad"
        value={valor} onChangeText={setValor} />
      <Text style={s.label}>De</Text>
      <Chips valor={de} onChange={setDe} />
      <Text style={s.label}>Para</Text>
      <Chips valor={para} onChange={setPara} />
      <TouchableOpacity style={s.botaoCheio} onPress={converter}><Text style={s.botaoTxt}>Converter</Text></TouchableOpacity>
      {!!resultado && <Text style={s.grande}>{resultado}</Text>}
      {!!erro && <Text style={s.erro}>{erro}</Text>}
      <TouchableOpacity style={s.botaoSec} onPress={() => navigation.navigate('Historico')}>
        <Text style={s.botaoSecTxt}>Ver histórico ({historico.length})</Text>
      </TouchableOpacity>
    </View>
  );
}

function Historico({ historico, setHistorico }) {
  return (
    <View style={s.tela}>
      <FlatList data={historico} keyExtractor={(_, i) => String(i)}
        ListEmptyComponent={<Text style={s.vazio}>Nenhuma conversão ainda.</Text>}
        renderItem={({ item }) => <View style={s.card}><Text style={s.titulo}>{item}</Text></View>} />
      {historico.length > 0 && (
        <TouchableOpacity style={s.botaoSec} onPress={() => setHistorico([])}>
          <Text style={s.botaoSecTxt}>Limpar histórico</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function MoedasApp() {
  const [historico, setHistorico] = useState([]);
  return (
    <Stack.Navigator screenOptions={opcoesStack}>
      <Stack.Screen name="Conversor" options={primeira('Conversor de Moedas')}>
        {(p) => <Conversor {...p} historico={historico} setHistorico={setHistorico} />}
      </Stack.Screen>
      <Stack.Screen name="Historico" options={{ title: 'Histórico' }}>
        {(p) => <Historico {...p} historico={historico} setHistorico={setHistorico} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
