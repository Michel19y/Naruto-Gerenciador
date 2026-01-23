// components/AddModal.tsx

import { addStyles as styles } from '@/assets/styles/addStyles';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useState } from 'react';
// ⭐️ IMPORT CORRIGIDO: Adicionado KeyboardAvoidingView e Platform
import { KeyboardAvoidingView, Modal, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

const elementos = ['Fogo', 'Água', 'Vento', 'Terra', 'Relâmpago', 'Outros', 'Nenhum']; // Adicionado 'Nenhum'
const colecoes = ['pontos_guilda', 'pontos_mensal', 'pontos_lua', 'pontos_sol', 'treino_sobrevivencia'];

// ⭐️ FUNÇÃO UTILITÁRIA PARA EXIBIR NOMES AMIGÁVEIS PARA A COLEÇÃO
const getFriendlyCollectionName = (col: string) => {
    switch (col) {
        case 'pontos_guilda': return 'Guilda';
        case 'pontos_mensal': return 'Mensal';
        case 'pontos_lua': return 'Lua';
        case 'pontos_sol': return 'Sol';
        case 'treino_sobrevivencia': return 'Sobrevivência';
        default: return col;
    }
};

interface AddModalProps {
  visible: boolean;
  onClose: () => void;
  // O onAdd recebe os dados do ninja
  onAdd: (ninjaData: any) => void;
}

export function AddModal({ visible, onClose, onAdd }: AddModalProps) {
  const [ninja, setNinja] = useState('');
  const [preco, setPreco] = useState('');
  const [fragAtual, setFragAtual] = useState('');
  const [fragTotal, setFragTotal] = useState('');
  const [saldo, setSaldo] = useState('');
  const [estrelas, setEstrelas] = useState('');
  const [elemento, setElemento] = useState<string | null>('Nenhum'); // Padrão: Nenhum
  const [colecao, setColecao] = useState(colecoes[0]);

  const handleSave = () => {
    if (!ninja.trim() || !preco || !fragAtual || !fragTotal) {
      alert('Por favor, preencha o Nome, Preço e Fragmentos (Atual e Total) antes de adicionar.');
      return;
    }
    
    // A chave do Firebase para o nome é 'ninja' (conforme seu index.tsx)
    onAdd({
      ninja: ninja.trim(), 
      preco: parseInt(preco),
      fragmentos_atual: parseInt(fragAtual),
      fragmentos_total: parseInt(fragTotal),
      saldo: saldo ? parseInt(saldo) : null,
      estrelas: estrelas ? parseInt(estrelas) : null,
      elemento: elemento || 'Ainda não adicionado',
      collection: colecao,
    });

    // Limpar campos
    setNinja('');
    setPreco('');
    setFragAtual('');
    setFragTotal('');
    setSaldo('');
    setEstrelas('');
    setElemento('Nenhum');
    setColecao(colecoes[0]);
    onClose();
  };

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      {/* ⭐️ SOLUÇÃO PARA O TECLADO: Envolve o conteúdo com KeyboardAvoidingView */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <SafeAreaView style={{ flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
          <View style={styles.modal}>
            <Text style={styles.title}>Adicionar Ninja</Text>

            {/* ScrollView permite rolar o conteúdo quando o teclado sobe */}
            <ScrollView showsVerticalScrollIndicator={false}>
                
                {/* ⭐️ PLACEHOLDER COLOR: Ajustada para ser visível */}
                <TextInput 
                    style={styles.input} 
                    placeholder="Nome do ninja" 
                    placeholderTextColor="#9ca3af" // Cor do placeholder
                    value={ninja} 
                    onChangeText={setNinja} 
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="Preço" 
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric" 
                    value={preco} 
                    onChangeText={setPreco} 
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="Fragmentos Atual" 
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric" 
                    value={fragAtual} 
                    onChangeText={setFragAtual} 
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="Fragmentos Total" 
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric" 
                    value={fragTotal} 
                    onChangeText={setFragTotal} 
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="Saldo (opcional)" 
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric" 
                    value={saldo} 
                    onChangeText={setSaldo} 
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="Estrelas (opcional: 4 ou 5)" 
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric" 
                    value={estrelas} 
                    onChangeText={setEstrelas} 
                />

                {/* Elemento */}
                <View style={styles.picker}>
                    <Text style={styles.label}>Elemento</Text>
                    <View style={styles.optionsContainer}>
                    {elementos.map(el => (
                        <TouchableOpacity
                        key={el}
                        style={[styles.option, elemento === el && styles.optionSelected]}
                        onPress={() => setElemento(el)}
                        >
                        <Text style={[styles.optionText, elemento === el && styles.optionTextSelected]}>{el}</Text>
                        </TouchableOpacity>
                    ))}
                    </View>
                </View>

                {/* Coleção */}
                <View style={styles.picker}>
                    <Text style={styles.label}>Origem / Coleção</Text>
                    <View style={styles.optionsContainer}>
                    {colecoes.map(col => (
                        <TouchableOpacity
                        key={col}
                        style={[styles.option, colecao === col && styles.optionSelected]}
                        onPress={() => setColecao(col)}
                        >
                        {/* ⭐️ NOME AMIGÁVEL */}
                        <Text style={[styles.optionText, colecao === col && styles.optionTextSelected]}>
                            {getFriendlyCollectionName(col)}
                        </Text>
                        </TouchableOpacity>
                    ))}
                    </View>
                </View>
                
                <View style={styles.buttons}>
                    <TouchableOpacity style={styles.confirmButton} onPress={handleSave}>
                    <Icon name="plus-circle" size={18} color="#000" />
                    <Text style={styles.buttonText}>Adicionar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                    <Text style={styles.buttonText}>Cancelar</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

