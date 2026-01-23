import { StyleSheet } from 'react-native';

export const indexstyles = StyleSheet.create({

  container: { flex: 1, backgroundColor: '#121212' },
  list: { paddingBottom: 20 },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  // ⭐️ NOVOS ESTILOS PARA A MENSAGEM DE LISTA VAZIA
  emptyListContainer: {
    padding: 20,
    alignItems: 'center',
    marginTop: 50,
    backgroundColor: '#1f2937', // Um fundo escuro sutil
    borderRadius: 12,
    marginHorizontal: 20,
    borderWidth: 1,
    borderColor: '#374151',
  },
  emptyListText: {
    fontSize: 16,
    color: '#f3f4f6', // Texto branco/claro
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '600',
  },
  clearFilterButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: '#2563eb', // Azul vibrante para ação (Pode ser ajustado para o laranja do seu tema se preferir)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  clearFilterText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  // FIM DOS NOVOS ESTILOS
});

