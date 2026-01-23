// components/EditModal.tsx

import { editModalStyles as styles } from '@/assets/styles/modalStyles';
import { Ninja } from '@/types/ninja';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
// ⭐️ IMPORT CORRIGIDO: Adicionado KeyboardAvoidingView, Platform e ScrollView
import { KeyboardAvoidingView, Modal, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

const colecoes = ['pontos_guilda', 'pontos_mensal', 'pontos_lua', 'pontos_sol', 'treino_sobrevivencia'];

// Atualizado para incluir 'Nenhum'
const elementos = ['Fogo', 'Água', 'Vento', 'Terra', 'Relâmpago', 'Outros', 'Nenhum', 'Ainda não adicionado'];

interface EditModalProps {
  visible: boolean;
  ninja: Ninja | null;
  onClose: () => void;
  
  // ⭐️ NOVO: Preço e Fragmentos Total
  editPreco: string;
  setEditPreco: (text: string) => void;
  editFragmentosTotal: string;
  setEditFragmentosTotal: (text: string) => void;
  // Fim dos Novos Campos
  
  editNinja: string;
  setEditNinja: (text: string) => void;
  editFragmentosAtual: string;
  setEditFragmentosAtual: (text: string) => void;
  editSaldo: string;
  setEditSaldo: (text: string) => void;
  setEditColecao: (text: string) => void;
  editColecao: string;
  editEstrelas: string;
  setEditEstrelas: (text: string) => void;
  editElemento: string;
  setEditElemento: (text: string) => void;
  onSave: () => void;
}

// ⭐️ FUNÇÃO UTILITÁRIA CORRIGIDA: Trata coleções para exibição amigável
const getFriendlyCollectionName = (col: string) => {
    switch (col) {
        case 'pontos_guilda': return 'Pontos da Guilda';
        case 'pontos_mensal': return 'Pontos Mensais';
        case 'pontos_lua': return 'Pontos Lua';
        case 'pontos_sol': return 'Pontos Sol';
        case 'treino_sobrevivencia': return 'Treino Sobrevivência';
        default: return col;
    }
};

export function EditModal({
  visible,
  ninja,
  onClose,
  
  // ⭐️ Desestruturação dos novos campos
  editPreco,
  setEditPreco,
  editFragmentosTotal,
  setEditFragmentosTotal,
  
  editNinja,
  setEditNinja,
  editFragmentosAtual,
  setEditFragmentosAtual,
  editSaldo,
  setEditSaldo,
  editEstrelas,
  setEditEstrelas,
  editElemento,
  setEditElemento,
  setEditColecao,
  editColecao,
  onSave,
}: EditModalProps) {
  if (!ninja) return null;

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      {/* ⭐️ SOLUÇÃO PARA O TECLADO: Envolve o conteúdo com KeyboardAvoidingView */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <SafeAreaView style={{ flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
          <View style={styles.modal}>
            <Text style={styles.title}>Editar {editNinja}</Text>
            
            {/* ScrollView permite rolar o conteúdo quando o teclado sobe */}
            <ScrollView showsVerticalScrollIndicator={false}>

              {/* 1. Nome do Ninja */}
              <TextInput
                style={styles.input}
                placeholder="Nome do Ninja"
                placeholderTextColor="#9ca3af" // Ajustado para o tema escuro
                value={editNinja}
                onChangeText={setEditNinja}
              />
              
              {/* 2. Preço */}
              <TextInput
                style={styles.input}
                placeholder="Preço"
                placeholderTextColor="#9ca3af"
                value={editPreco}
                onChangeText={setEditPreco}
                keyboardType="numeric"
              />

              {/* 3. Fragmentos Atual */}
              <TextInput
                style={styles.input}
                placeholder="Fragmentos Atual"
                placeholderTextColor="#9ca3af"
                value={editFragmentosAtual}
                onChangeText={setEditFragmentosAtual}
                keyboardType="numeric"
              />

              {/* 4. Fragmentos Total */}
              <TextInput
                style={styles.input}
                placeholder="Fragmentos Total"
                placeholderTextColor="#9ca3af"
                value={editFragmentosTotal}
                onChangeText={setEditFragmentosTotal}
                keyboardType="numeric"
              />

              {/* 5. Saldo */}
              <TextInput
                style={styles.input}
                placeholder="Saldo"
                placeholderTextColor="#9ca3af"
                value={editSaldo}
                onChangeText={setEditSaldo}
                keyboardType="numeric"
              />

              {/* 6. Estrelas */}
              <TextInput
                style={styles.input}
                placeholder="Estrelas (ex: 4 ou 5)"
                placeholderTextColor="#9ca3af"
                value={editEstrelas}
                onChangeText={setEditEstrelas}
                keyboardType="numeric"
              />

              {/* 7. Seletor de Elemento */}
              <View style={styles.picker}>
                <Text style={styles.label}>Elemento</Text>
                <View style={styles.optionsContainer}>
                    {elementos.map(el => (
                    <TouchableOpacity
                        key={el}
                        style={[styles.option, editElemento === el && styles.selected]}
                        onPress={() => setEditElemento(el)}
                    >
                        <Text style={[styles.optionText, editElemento === el && styles.selectedText]}>
                        {el}
                        </Text>
                    </TouchableOpacity>
                    ))}
                </View>
              </View>

              {/* 8. Seletor de Coleções */}
              <View style={styles.picker}>
                <Text style={styles.label}>Coleção / Origem</Text>
                <View style={styles.optionsContainer}>
                    {colecoes.map(col => ( 
                    <TouchableOpacity
                        key={col}
                        style={[styles.option, editColecao === col && styles.selected]}
                        onPress={() => setEditColecao(col)}
                    >
                        <Text style={[styles.optionText, editColecao === col && styles.selectedText]}>
                        {getFriendlyCollectionName(col)} 
                        </Text>
                    </TouchableOpacity>
                    ))}
                </View>
              </View>

              {/* Botões */}
              <View style={styles.buttons}>
                <TouchableOpacity style={styles.confirm} onPress={onSave}>
                  <Icon name="content-save" size={18} color="#000" />
                  <Text style={styles.btnText}>Salvar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancel} onPress={onClose}>
                  <Text style={styles.btnText}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

