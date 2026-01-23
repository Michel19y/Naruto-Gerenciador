import { indexstyles as styles } from '@/assets/styles/indexStyles';
import { AddModal } from '@/components/AddModal';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import { EditModal } from '@/components/EditModal';
// ⭐️ IMPORT DO TIPO SortOption
import { FilterModal, SortOption } from '@/components/FilterModal';
import { Header } from '@/components/Header';
import { NinjaCard } from '@/components/NinjaCard';
import { addDoc, collection, db, deleteDoc, doc, getDocs, updateDoc } from '@/services/firebase';
import { Ninja } from '@/types/ninja';
// ⭐️ ASSUMINDO QUE applyFilters AGORA TRATA A ORDENAÇÃO
import { applyFilters } from '@/utils/filters';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const COLLECTIONS = ['pontos_guilda', 'pontos_lua', 'pontos_sol', 'treino_sobrevivencia', 'pontos_mensal'];

// ⭐️ FUNÇÃO UTILITÁRIA DE FORMATAÇÃO (Para o Modal e Edição)
const getFriendlyCollectionName = (collection: string | null | undefined): string => {
  if (!collection) return 'Desconhecida';

  switch (collection) {
    case 'pontos_guilda':
      return 'Pontos da Guilda';
    case 'pontos_mensal':
      return 'Pontos Mensais';
    case 'pontos_lua':
      return 'Pontos Lua';
    case 'pontos_sol':
      return 'Pontos Sol';
    case 'treino_sobrevivencia':
      return 'Treino Sobrevivência';
    default:
      return collection.replace(/_/g, ' ').replace(/(^\w|\s\w)/g, m => m.toUpperCase());
  }
};

export default function HomeScreen() {
  const [data, setData] = useState<Ninja[]>([]);
  const [filteredData, setFilteredData] = useState<Ninja[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedNinja, setSelectedNinja] = useState<Ninja | null>(null);
  const [editColecao, setEditColecao] = useState('');
  const [addModalVisible, setAddModalVisible] = useState(false);
  
  // ⭐️ ESTADOS DE FILTRO
  const [filterText, setFilterText] = useState('');
  const [filterEstrelas, setFilterEstrelas] = useState<number | null>(null);
  const [filterElemento, setFilterElemento] = useState<string | null>(null);
  const [filterColecao, setFilterColecao] = useState<string | null>(null); 
  
  // ⭐️ NOVO ESTADO DE ORDENAÇÃO
  const [sortOrder, setSortOrder] = useState<SortOption>('Padrao');


  // ⭐️ ESTADOS DO FORMULÁRIO DE EDIÇÃO COMPLETOS
  const [editNinja, setEditNinja] = useState(''); 
  const [editFragmentosAtual, setEditFragmentosAtual] = useState('');
  const [editPreco, setEditPreco] = useState(''); 
  const [editFragmentosTotal, setEditFragmentosTotal] = useState('');
  const [editSaldo, setEditSaldo] = useState('');
  const [editEstrelas, setEditEstrelas] = useState('');
  const [editElemento, setEditElemento] = useState('');

  // ESTADOS PARA O MODAL DE CONFIRMAÇÃO ESTILIZADO
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [ninjaToDelete, setNinjaToDelete] = useState<{ id: string, collection: string, ninjaName: string } | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  // ----------------------------------------------------
  // FUNÇÕES DE SERVIÇO (CRUD)
  // ----------------------------------------------------

  const deleteDocument = useCallback(async (collectionName: string, documentId: string) => {
    const docRef = doc(db, collectionName, documentId);
    await deleteDoc(docRef);
  }, []);
  
  // ⭐️ fetchData ATUALIZADO para usar a ordenação
  const fetchData = async () => {
    setLoading(true);
    try {
      const allData: Ninja[] = [];
      for (const col of COLLECTIONS) {
        const snap = await getDocs(collection(db, col));
        snap.forEach(d => {
          const data = d.data();
          allData.push({ 
              id: d.id, 
              ...data, 
              collection: col, 
              estrelas: data.estrelas ?? null, 
              elemento: data.elemento ?? 'Ainda não adicionado',
              
              // Garante que os campos numéricos tenham fallback para 0
              fragmentos_total: data.fragmentos_total ?? 0, 
              fragmentos_atual: data.fragmentos_atual ?? 0,
              preco: data.preco ?? 0, // Adicionado fallback para preço
              
          } as Ninja);
        });
      }
      setData(allData);
      // Aplica filtros e ordenação na busca inicial
      setFilteredData(applyFilters(allData, filterText, filterEstrelas, filterElemento, filterColecao, sortOrder)); 
    } catch (e) { 
        console.error("Erro ao buscar dados:", e); 
    }
    setLoading(false);
    Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }).start();
  };
  
  // FUNÇÃO QUE ABRE O MODAL ESTILIZADO
  const handleOpenDelete = useCallback((id: string, collectionName: string, ninjaName: string) => {
    setNinjaToDelete({ id, collection: collectionName, ninjaName });
    setConfirmModalVisible(true);
  }, []);

  // FUNÇÃO QUE EXECUTA A DELEÇÃO APÓS A CONFIRMAÇÃO
  const confirmDelete = useCallback(async () => {
    if (!ninjaToDelete) return;
    
    setConfirmModalVisible(false);

    try {
        setLoading(true);
        await deleteDocument(ninjaToDelete.collection, ninjaToDelete.id); 
        await fetchData();
    } catch (error) {
        console.error("Erro ao deletar ninja:", error);
        Alert.alert("Erro", "Falha ao excluir Ninja.");
    } finally {
        setLoading(false);
        setNinjaToDelete(null); 
    }
  }, [deleteDocument, fetchData, ninjaToDelete]);
  

  // ----------------------------------------------------
  // FUNÇÕES DE UI E FORMULÁRIO
  // ----------------------------------------------------

  useEffect(() => { fetchData(); }, []);

  // ⭐️ handleApplyFilter ATUALIZADO para usar a ordenação
  const handleApplyFilter = () => {
    // Passa o novo estado de ordenação para a função de filtros
    setFilteredData(applyFilters(data, filterText, filterEstrelas, filterElemento, filterColecao, sortOrder));
    setModalVisible(false);
  };

  // ⭐️ openEdit ATUALIZADO
  const openEdit = (ninja: Ninja) => {
      setSelectedNinja(ninja);
      setEditNinja(ninja.ninja); 
      setEditFragmentosAtual(ninja.fragmentos_atual?.toString() || '');
      setEditSaldo(ninja.saldo?.toString() || '');
      setEditEstrelas(ninja.estrelas?.toString() || '');
      setEditColecao(ninja.collection || COLLECTIONS[0]);
      setEditElemento(ninja.elemento || 'Ainda não adicionado');
      
      // Carrega os novos dados para edição
      setEditPreco(ninja.preco?.toString() || '');
      setEditFragmentosTotal(ninja.fragmentos_total?.toString() || '');
      
      setEditModalVisible(true);
  };
  
  const handleOpenAddModal = () => {
    setAddModalVisible(true);
  };

  // ⭐️ saveEdit COMPLETO
  const saveEdit = async () => {
      if (!selectedNinja || !selectedNinja.collection || !selectedNinja.id) {
          Alert.alert("Erro", "Ninja selecionado inválido ou sem ID.");
          return;
      }

      // Prepara os dados de atualização
      const formUpdates = {
          ninja: editNinja.trim(),
          preco: parseInt(editPreco) || null,
          fragmentos_total: parseInt(editFragmentosTotal) || 0,
          fragmentos_atual: parseInt(editFragmentosAtual) || 0,
          saldo: parseInt(editSaldo) || null,
          estrelas: parseInt(editEstrelas) || null,
          elemento: editElemento,
      };

      const newCollection = editColecao;
      const oldCollection = selectedNinja.collection;
      const ninjaId = selectedNinja.id;

      try {
          if (newCollection && newCollection !== oldCollection) {
              // 1. Mover: Adiciona à nova coleção
              await addDoc(collection(db, newCollection), formUpdates);
              // 2. Deleta da antiga
              await deleteDoc(doc(db, oldCollection, ninjaId));
          } else {
              // Apenas Atualiza
              await updateDoc(doc(db, oldCollection, ninjaId), formUpdates);
          }

          fetchData();
          setEditModalVisible(false);
          Alert.alert("Sucesso", "Ninja salvo com sucesso.");

      } catch (e) { 
          console.error("Erro ao salvar/mover ninja:", e); 
          Alert.alert("Erro ao Salvar", "Falha ao salvar/mover ninja: " + (e as Error).message);
      }
  };

  const saveNewNinja = async (ninjaData: any) => { 
    try {
      if (!ninjaData.ninja || ninjaData.ninja.trim() === '') {
          console.error("Nome do ninja está vazio e não será salvo.");
          return; 
      }
      
      await addDoc(collection(db, ninjaData.collection), {
        ninja: ninjaData.ninja.trim(), 
        preco: parseInt(ninjaData.preco) || null,
        fragmentos_atual: parseInt(ninjaData.fragmentos_atual) || 0,
        fragmentos_total: parseInt(ninjaData.fragmentos_total) || 0,
        saldo: parseInt(ninjaData.saldo) || null,
        estrelas: parseInt(ninjaData.estrelas) || null,
        elemento: ninjaData.elemento,
      });
      
      fetchData(); 
    } catch (e) {
      console.error("Erro ao adicionar ninja:", e);
    }
  };
  
  // ⭐️ NOVO COMPONENTE: Exibido quando filteredData.length é 0
  const EmptyListMessage = () => {
      // Não exibe a mensagem enquanto estiver carregando
      if (loading) return null; 

      const isFiltered = filterText || filterEstrelas !== null || filterElemento || filterColecao;

      return (
          <View style={styles.emptyListContainer}>
              <Text style={styles.emptyListText}>
                  {isFiltered 
                      ? "Nenhum ninja encontrado para o filtro atual."
                      : "Nenhum ninja cadastrado. Adicione um novo ninja!"
                  }
              </Text>
              
              {/* Opção para ver/limpar filtros se houver filtro ativo */}
              {isFiltered && (
                  <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.clearFilterButton}>
                      <Text style={styles.clearFilterText}>Ver/Limpar Filtros</Text>
                  </TouchableOpacity>
              )}
          </View>
      );
  };

  // ----------------------------------------------------
  // RENDERIZAÇÃO
  // ----------------------------------------------------

  return (
    <SafeAreaView style={[{ flex: 1 },styles.container]}>
   <StatusBar style="light" />
      <FlatList
        data={filteredData}
        renderItem={({ item }) => (
          <NinjaCard 
            item={item} 
            onPress={() => openEdit(item)} 
            fadeAnim={fadeAnim} 
            // ⭐️ CORREÇÃO TIPAGEM: Usar ?? '' para evitar o erro 'string | undefined'
            onDelete={() => handleOpenDelete(item.id ?? '', item.collection ?? '', item.ninja ?? '')} 
          />
        )}
        keyExtractor={item => item.id!}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<Header 
          onFilterPress={() => setModalVisible(true)} 
          onRefreshPress={fetchData} 
          onAddPress={handleOpenAddModal} 
          loading={loading} 
        />}      
        // ⭐️ NOVO PROP AQUI: Exibe a mensagem se a lista estiver vazia
        ListEmptyComponent={EmptyListMessage} 
      />
        
        {loading && (
            <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color="#f59e0b" />
            </View>
        )}

      <FilterModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        filterText={filterText}
        setFilterText={setFilterText}
        filterEstrelas={filterEstrelas}
        setFilterEstrelas={setFilterEstrelas}
        filterElemento={filterElemento}
        setFilterElemento={setFilterElemento}
        filterColecao={filterColecao}
        setFilterColecao={setFilterColecao}
        // ⭐️ NOVOS PROPS DE ORDENAÇÃO
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        onApply={handleApplyFilter}
      />

      <EditModal
        visible={editModalVisible}
        ninja={selectedNinja}
        onClose={() => setEditModalVisible(false)}
        editNinja={editNinja}
        setEditNinja={setEditNinja}
        editFragmentosAtual={editFragmentosAtual}
        setEditFragmentosAtual={setEditFragmentosAtual}
        // ⭐️ NOVOS PROPS PARA EDIÇÃO
        editPreco={editPreco}
        setEditPreco={setEditPreco}
        editFragmentosTotal={editFragmentosTotal}
        setEditFragmentosTotal={setEditFragmentosTotal}
        // Fim dos novos props
        editSaldo={editSaldo}
        setEditSaldo={setEditSaldo}
        editEstrelas={editEstrelas}
        setEditEstrelas={setEditEstrelas}
        editElemento={editElemento}
        setEditElemento={setEditElemento}
        editColecao={editColecao}
        setEditColecao={setEditColecao}
        onSave={saveEdit}
      />
      
      <AddModal
        visible={addModalVisible}
        onClose={() => setAddModalVisible(false)}
        onAdd={saveNewNinja}
      />
      
      {/* MODAL DE CONFIRMAÇÃO ESTILIZADO */}
      <ConfirmationModal
        visible={confirmModalVisible}
        onClose={() => { setConfirmModalVisible(false); setNinjaToDelete(null); }}
        title="Confirmar Exclusão"
        message={`Você tem certeza que deseja excluir o ninja ${ninjaToDelete?.ninjaName} da coleção "${getFriendlyCollectionName(ninjaToDelete?.collection)}"? Esta ação é irreversível.`}
        onConfirm={confirmDelete}
        confirmText="Excluir"
        cancelText="Cancelar"
      />

    </SafeAreaView>
  );
}

