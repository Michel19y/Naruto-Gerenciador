// components/FilterModal.tsx

import { filterStyles as styles } from '@/assets/styles/filterStyles';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { KeyboardAvoidingView, Modal, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

const elementos = ['Fogo', 'Água', 'Vento', 'Terra', 'Relâmpago', 'Outros', 'Ainda não adicionado'];
const colecoes = ['Todos', 'pontos_guilda', 'pontos_lua', 'pontos_sol', 'treino_sobrevivencia', 'pontos_mensal'];

// ⭐️ NOVOS CRITÉRIOS DE ORDENAÇÃO
const sortOptions = [
    'Padrao',
    'Mais Barato (Total)',
    'Mais Perto de Upar', 
];
export type SortOption = 'Padrao' | 'Mais Barato (Total)' | 'Mais Perto de Upar';


interface Props {
  visible: boolean;
  onClose: () => void;
  filterText: string;
  setFilterText: (t: string) => void;
  filterEstrelas: number | null;
  setFilterEstrelas: (n: number | null) => void;
  filterElemento: string | null;
  setFilterElemento: (s: string | null) => void;
  filterColecao: string | null;
  setFilterColecao: (s: string | null) => void;
  
  // ⭐️ NOVO: Campo de Ordenação
  sortOrder: SortOption;
  setSortOrder: (s: SortOption) => void;
  
  onApply: () => void;
}

const getFriendlyCollectionName = (col: string) => {
    if (col === 'Todos') return 'Todos';
    if (col === 'pontos_mensal') return 'Mensal';
    return col.replace('pontos_', '').replace('treino_', '');
};

export function FilterModal({
  visible,
  onClose,
  filterText,
  setFilterText,
  filterEstrelas,
  setFilterEstrelas,
  filterElemento,
  setFilterElemento,
  filterColecao,
  setFilterColecao,
  
  // ⭐️ Novo Campo de Ordenação
  sortOrder,
  setSortOrder,
  
  onApply,
}: Props) {
  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <SafeAreaView style={{ flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
          <View style={styles.modal}>
            <Text style={styles.title}>Filtrar e Ordenar Ninjas</Text>

            <ScrollView showsVerticalScrollIndicator={false}>
                
                {/* 1. Campo: Nome */}
                <TextInput
                    style={styles.input}
                    placeholder="Nome do ninja"
                    placeholderTextColor="#9ca3af"
                    value={filterText}
                    onChangeText={setFilterText}
                />

                {/* 2. Campo: Estrelas */}
                <TextInput
                    style={styles.input}
                    placeholder="Estrelas (ex: 4 ou 5)"
                    placeholderTextColor="#9ca3af"
                    keyboardType="numeric"
                    value={filterEstrelas?.toString() ?? ''}
                    onChangeText={(v) => setFilterEstrelas(v ? parseInt(v) : null)}
                />

                {/* 3. Picker: Elemento */}
                <View style={styles.picker}>
                    <Text style={styles.label}>Elemento</Text>
                    <View style={styles.optionsContainer}>
                    {elementos.map((el) => {
                        const isSelected = filterElemento === el;
                        return (
                        <TouchableOpacity
                            key={el}
                            style={[styles.option, isSelected && styles.optionSelected]}
                            onPress={() => setFilterElemento(isSelected ? null : el)}
                        >
                            <Text
                            style={[
                                styles.optionText,
                                isSelected && styles.optionTextSelected,
                            ]}
                            >
                            {el}
                            </Text>
                        </TouchableOpacity>
                        );
                    })}
                    </View>
                </View>

                {/* 4. Picker: Coleção/Origem */}
                <View style={styles.picker}>
                    <Text style={styles.label}>Coleção / Origem</Text>
                    <View style={styles.optionsContainer}>
                    {colecoes.map((col) => {
                        const isSelected = filterColecao === col; 
                        return (
                        <TouchableOpacity
                            key={col}
                            style={[styles.option, isSelected && styles.optionSelected]} 
                            onPress={() => setFilterColecao(isSelected ? null : col)}
                        >
                            <Text
                            style={[
                                styles.optionText,
                                isSelected && styles.optionTextSelected,
                            ]}
                            >
                            {getFriendlyCollectionName(col)}
                            </Text>
                        </TouchableOpacity>
                        );
                    })}
                    </View>
                </View>
                
                {/* --- */}

                {/* ⭐️ NOVO: Picker: Ordenação */}
                <View style={styles.picker}>
                    <Text style={styles.label}>Ordenar por</Text>
                    <View style={styles.optionsContainer}>
                    {sortOptions.map((opt) => {
                        const isSelected = sortOrder === opt; 
                        return (
                        <TouchableOpacity
                            key={opt}
                            style={[styles.option, isSelected && styles.optionSelected]} 
                            onPress={() => setSortOrder(opt as SortOption)}
                        >
                            <Text
                            style={[
                                styles.optionText,
                                isSelected && styles.optionTextSelected,
                            ]}
                            >
                            {opt}
                            </Text>
                        </TouchableOpacity>
                        );
                    })}
                    </View>
                </View>

                {/* Botões */}
                <View style={styles.buttons}>
                    <TouchableOpacity style={styles.confirmButton} onPress={onApply}>
                    <Icon name="magnify" size={18} color="#000" />
                    <Text style={styles.buttonText}>Aplicar</Text>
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

