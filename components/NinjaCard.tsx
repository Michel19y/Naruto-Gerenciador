// components/NinjaCard.tsx

import { ninjastyles as styles } from '@/assets/styles/ninjaStyles';
// ⭐️ IMPORT CORRIGIDO: Importando o tipo enriquecido do filters.ts
import { NinjaCalculado } from '@/utils/filters';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { Animated, Text, TouchableOpacity, View } from 'react-native';

interface NinjaCardProps {
  // ⭐️ USANDO O TIPO ENRIQUECIDO
  item: NinjaCalculado; 
  onPress: () => void;
  onDelete: () => void; 
  fadeAnim: Animated.Value;
  // ⭐️ REMOVIDO ninjaWebStyles daqui e da chamada
}

// FUNÇÃO PARA FORMATAR ORIGEM (Coleção)
const getFriendlyCollectionName = (col: string | undefined): string => {
    if (!col) return 'N/A';
    switch (col) {
        case 'pontos_guilda': return 'Guilda';
        case 'pontos_mensal': return 'Mensal';
        case 'pontos_lua': return 'Lua';
        case 'pontos_sol': return 'Sol';
        case 'treino_sobrevivencia': return 'Sobrevivência';
        default: return col.replace(/_/g, ' ');
    }
};

export function NinjaCard({ item, onPress, onDelete, fadeAnim }: NinjaCardProps) {
  
    // ⭐️ CAMPOS ORIGINAIS
    const preco = item.preco?.toString() ?? 'N/A';
    const fragAtual = item.fragmentos_atual?.toString() ?? 'N/A';
    const fragTotal = item.fragmentos_total?.toString() ?? 'N/A';
    const saldo = item.saldo?.toString() ?? 'N/A';
    const estrelas = item.estrelas?.toString() ?? '—';
    const elemento = item.elemento ?? 'Nenhum';
    const origem = getFriendlyCollectionName(item.collection);

    // ⭐️ NOVOS CAMPOS CALCULADOS (Garantidos pelo NinjaCalculado no filters.ts)
    const faltando = item.fragmentosFaltando?.toString() ?? 'N/A';
    // O custo é arredondado para evitar números decimais longos no display.
    const custo = item.custoTotal !== undefined ? Math.round(item.custoTotal).toString() : 'N/A';


  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <TouchableOpacity 
        onPress={onPress} 
        // ⭐️ REMOVIDA A REFERÊNCIA A ninjaWebStyles
        style={[styles.container]} 
      >
        
        <View style={styles.header}>
          <Icon name="shuriken" size={22} color="#f59e0b" />
          <Text style={styles.title}>{item.ninja}</Text>
          
          {/* ⭐️ NOVO: Badge de Destaque (Fragmentos Faltando) */}
          <View style={styles.highlightBadge}>
              <Text style={styles.highlightText}>
                  Faltam: {faltando}
              </Text>
          </View>

          <TouchableOpacity 
            onPress={(e) => { 
                e.stopPropagation(); 
                onDelete(); 
            }} 
            style={styles.deleteButton}
          >
            <Icon name="trash-can" size={24} color="#f00" />
          </TouchableOpacity>
        
        </View>
        
        {/* Bloco de Detalhes Linha por Linha */}
        <View style={styles.detailsContainer}> 
             <Text style={styles.detailLine}>
                <Text style={styles.labelText}>Preço:</Text> {preco}
                <Text style={styles.spacer}> | </Text>
                {/* ⭐️ NOVO CAMPO: Custo Total */}
                <Text style={styles.labelText}>Custo Total:</Text> {custo}
                <Text style={styles.spacer}> | </Text>
                <Text style={styles.labelText}>Estrelas:</Text> {estrelas}
            </Text>
            
            <Text style={styles.detailLine}>
                <Text style={styles.labelText}>Fragmentos Atual:</Text> {fragAtual}
                <Text style={styles.spacer}> | </Text>
                <Text style={styles.labelText}>Fragmentos Total:</Text> {fragTotal}
                <Text style={styles.spacer}> | </Text>
                <Text style={styles.labelText}>Saldo:</Text> {saldo}
            </Text>

            <Text style={styles.detailLine}>
                <Text style={styles.labelText}>Elemento:</Text> {elemento}
                <Text style={styles.spacer}> | </Text>
                <Text style={styles.labelText}>Origem:</Text> {origem}
            </Text>
        </View>
        
      </TouchableOpacity>
    </Animated.View>
  );
}

