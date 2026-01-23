import { Platform, StyleSheet } from "react-native";

// Cores centrais
const ACCENT_COLOR = '#f59e0b';
const ACCENT_COLOR_LIGHT = '#f5a623';
const BACKGROUND_COLOR = '#1a1a1a';
const TEXT_COLOR = '#ddd';

// Lógica de Sombra Condicional (Apenas iOS e Android)
const getShadowStyle = () => {
  return Platform.select({
    ios: {
      shadowColor: ACCENT_COLOR,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.4,
      shadowRadius: 4,
    },
    android: {
      elevation: 8, 
      shadowColor: ACCENT_COLOR,
    },
    // Removida a lógica 'web'
    default: {
      shadowColor: ACCENT_COLOR,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.4,
      shadowRadius: 4,
    }
  });
};

// ⭐️ REMOVIDO: Export const ninjaWebStyles
export const ninjaWebStyles = {}; 


export const ninjastyles = StyleSheet.create({
    container: {
    backgroundColor: BACKGROUND_COLOR,
    borderColor: ACCENT_COLOR,
    borderWidth: 1.2,
    borderRadius: 14,
    marginBottom: 10,
    padding: 18, 
    
    // Aplica a sombra nativa
    ...getShadowStyle(),

    ...Platform.select({
        // ⭐️ REMOVIDO: Lógica 'web' aqui
        default: {
             // Estilo Padrão para Mobile (iOS/Android)
             marginHorizontal: 16, 
        }
    }),
  },
  header: { 
      flexDirection: 'row', 
      alignItems: 'center', 
      marginBottom: 8,
      gap: 8,
      justifyContent: 'space-between', 
  },
  title: { 
      fontSize: 20, 
      color: ACCENT_COLOR_LIGHT, 
      fontWeight: 'bold',
      flex: 1, 
  },
  
  detailsContainer: {
    paddingTop: 5,
    borderTopWidth: 1,
    borderTopColor: '#333',
    marginTop: 5,
  },
  detailLine: {
    fontSize: 15, 
    color: TEXT_COLOR, 
    lineHeight: 24, 
  },
  labelText: {
    fontWeight: 'bold',
    color: ACCENT_COLOR,
  },
  spacer: {
    color: '#666',
    marginHorizontal: 5,
  },
  
  highlightBadge: {
    backgroundColor: '#333', // Fundo escuro sutil
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 10,
    // Garante que o badge fique à esquerda do botão de exclusão
    flexShrink: 0, 
  },
  highlightText: {
    color: '#ffdd00', // Amarelo/Ouro vibrante
    fontWeight: 'bold',
    fontSize: 13,
  },

  text: { 
      fontSize: 15, 
      color: TEXT_COLOR, 
      marginBottom: 3 
  },
  deleteButton: {
    padding: 5,
    marginLeft: 10,
    flexShrink: 0, 
  }
});