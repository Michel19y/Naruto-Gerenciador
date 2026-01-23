// components/Header.tsx
import { headerstyles as styles } from '@/assets/styles/headerStyles'; // A
import { HelloWave } from '@/components/hello-wave';
import { ThemedText } from '@/components/themed-text';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { TouchableOpacity, View } from 'react-native';

interface HeaderProps {
  onFilterPress: () => void;
  onRefreshPress: () => void;
  onAddPress: () => void; // Recebe a função
  loading: boolean;
}

export function Header({ 
  onFilterPress, 
  onRefreshPress, 
  onAddPress, // Agora está sendo usado
  loading 
}: HeaderProps) {
  return (
    <>
      <View style={styles.titleContainer}>
        <ThemedText type="title" style={styles.titleText}>Naruto Gerenciador</ThemedText>
        <HelloWave />
      </View>

      {/* Todos os botões dentro do mesmo row */}
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionButton} onPress={onFilterPress}>
          <Icon name="filter-variant" size={20} color="#000" />
          <ThemedText style={styles.actionButtonText}>Filtrar</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, { backgroundColor: '#f5a623bb' }]} onPress={onRefreshPress}>
          <Icon name="refresh" size={20} color="#000" />
          <ThemedText style={styles.actionButtonText}>Atualizar</ThemedText>
        </TouchableOpacity>

        {/* Botão Adicionar agora dentro do row */}
        <TouchableOpacity style={styles.actionButton} onPress={onAddPress}>
          <Icon name="plus-circle" size={20} color="#000" />
          <ThemedText style={styles.actionButtonText}>Adicionar</ThemedText>
        </TouchableOpacity>
      </View>

      {loading && <ThemedText style={styles.loadingText}>Carregando dados...</ThemedText>}
    </>
  );
}


