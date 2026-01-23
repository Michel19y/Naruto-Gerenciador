
import { Ninja } from "@/types/ninja";

// ⭐️ EXTENDENDO A INTERFACE NINJA PARA INCLUIR OS CAMPOS CALCULADOS
export interface NinjaCalculado extends Ninja {
    fragmentosFaltando?: number;
    custoTotal?: number;
}

export type SortOption = 'Padrao' | 'Mais Barato (Total)' | 'Mais Perto de Upar'; 

// Adicione NinjaCalculado no retorno e no tipo do array de entrada
export const applyFilters = (
  data: Ninja[],
  filterText: string,
  filterEstrelas: number | null,
  filterElemento: string | null,
  filterColecao: string | null,
  sortOrder: SortOption 
): NinjaCalculado[] => { // ⭐️ O array retornado é de NinjaCalculado

    // --- 0. PRÉ-CÁLCULO E ENRIQUECIMENTO DOS DADOS ---
    // Cria uma cópia com os campos calculados para facilitar o filtro e a renderização
    const enrichedData: NinjaCalculado[] = data.map(ninja => {
        const fragAtual = ninja.fragmentos_atual ?? 0;
        const totalFrag = ninja.fragmentos_total ?? 0;
        const preco = ninja.preco ?? 0;
        const faltando = Math.max(0, totalFrag - fragAtual);
        const custoTotal = faltando * preco;

        return {
            ...ninja,
            fragmentosFaltando: faltando, // Adiciona o campo calculado
            custoTotal: custoTotal,       // Adiciona o campo calculado
        };
    });


  let filtered = enrichedData; // Filtramos o array enriquecido
    
  // --- 1. ETAPA DE FILTRAGEM (USANDO filtered) ---
  // ... (Sua lógica de filtragem permanece a mesma, agora usando 'filtered')
  if (filterColecao && filterColecao !== 'Todos') {
    filtered = filtered.filter(item => item.collection === filterColecao);
  }
  // ... (outros filtros)

  // Filtro por Texto/Nome
  if (filterText.trim()) {
    const lowerFilterText = filterText.toLowerCase();
    filtered = filtered.filter(item =>
      (item.ninja || '').toLowerCase().includes(lowerFilterText)
    );
  }

  // Filtro por Estrelas
  if (filterEstrelas !== null) {
    filtered = filtered.filter(item => item.estrelas === filterEstrelas);
  }

  // Filtro por Elemento
  if (filterElemento && filterElemento !== 'Todos') {
    filtered = filtered.filter(item => item.elemento === filterElemento);
  }
  
  // --- 2. ETAPA DE ORDENAÇÃO ---
  
  if (sortOrder === 'Padrao') {
      return filtered;
  }
  
  const sorted = [...filtered].sort((a, b) => {
      // Usamos os campos calculados que acabamos de adicionar
      const faltandoA = a.fragmentosFaltando ?? 0;
      const faltandoB = b.fragmentosFaltando ?? 0;
      const custoA = a.custoTotal ?? 0;
      const custoB = b.custoTotal ?? 0;


      if (sortOrder === 'Mais Barato (Total)') {
          return custoA - custoB;
      }

      if (sortOrder === 'Mais Perto de Upar') {
          return faltandoA - faltandoB;
      }

      return 0;
  });
  
  // --- 3. LOG DE DEBUG (Continua o mesmo, mas agora usando os campos calculados) ---
  console.log(`\n--- Ordenação Aplicada: ${sortOrder} ---`);
  
  sorted.slice(0, 5).forEach((ninja, index) => {
      let logMessage = `[${index + 1}º] Ninja: ${ninja.ninja}`;

      if (sortOrder === 'Mais Perto de Upar') {
           logMessage += ` | Fragmentos Faltando: ${ninja.fragmentosFaltando}`;
      } else if (sortOrder === 'Mais Barato (Total)') {
           logMessage += ` | Custo Total: ${ninja.custoTotal}`;
      }
      
      console.log(logMessage);
  });
  console.log("------------------------------------------");

  return sorted;
};

