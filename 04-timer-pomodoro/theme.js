import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

export const COR = '#007fd7';         
export const VERMELHO = '#de0606';     
export const VINHO = '#ac0202';        
export const CINZA_ESCURO = '#3f3f3f'; 
export const CINZA_CLARO = '#e2e2e2';  

export const opcoesStack = {
  headerStyle: { backgroundColor: COR },
  headerTintColor: '#fff',
  contentStyle: { backgroundColor: 'transparent' },
};


export const primeira = (titulo) => ({ navigation }) => ({
  title: titulo,
  headerLeft: () => (
    <TouchableOpacity onPress={() => navigation.getParent()?.goBack()}>
      <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 24 }}>‹   </Text>
    </TouchableOpacity>
  ),
});

export const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: 'rgba(226,226,226,0.92)', padding: 16, margin: 10, borderRadius: 16, borderWidth: 3, borderColor: 'transparent'},
  centro: { alignItems: 'center' },
  linha: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  input: { flex: 1, backgroundColor: '#fff', borderRadius: 10, padding: 12, fontSize: 16, borderWidth: 1, borderColor: CINZA_ESCURO },
  botao: { backgroundColor: COR, borderRadius: 10, paddingVertical: 12, paddingHorizontal: 18, marginLeft: 8, alignItems: 'center' },
  botaoCheio: { backgroundColor: COR, borderRadius: 10, padding: 14, alignItems: 'center', marginTop: 12 },
  botaoSec: { backgroundColor: '#fff', borderWidth: 1, borderColor: VERMELHO, borderRadius: 10, padding: 14, alignItems: 'center', marginTop: 12 },
  botaoTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  botaoSecTxt: { color: VERMELHO, fontSize: 16, fontWeight: 'bold' },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 8, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: CINZA_CLARO, borderLeftWidth: 5, borderLeftColor: VERMELHO },  titulo: { fontSize: 16, color: CINZA_ESCURO },
  vazio: { textAlign: 'center', color: CINZA_ESCURO, marginTop: 24 },
  rodape: { textAlign: 'center', color: CINZA_ESCURO, marginTop: 8 },
  link: { color: COR, fontWeight: 'bold', marginLeft: 12 },
  label: { fontSize: 14, color: CINZA_ESCURO, marginTop: 12, marginBottom: 6, fontWeight: '600' },
  erro: { color: VINHO, marginTop: 12, textAlign: 'center' },
  check: { width: 20, height: 20, borderRadius: 4, borderWidth: 2, borderColor: COR, marginRight: 10 },
  checkOn: { backgroundColor: COR },
  grande: { fontSize: 22, fontWeight: 'bold', color: CINZA_ESCURO, textAlign: 'center', marginVertical: 12 },
});