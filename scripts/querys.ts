import { collection, db, getDocs } from "../services/firebase";

// Coleções do app
const colecoes = [
  "pontos_guilda",
  "pontos_lua",
  "pontos_sol",
  "treino_sobrevivencia",
  "pontos_mensal",
];

interface Ninja {
  id: string;
  ninja: string;
  estrelas: number;
  elemento: string;
  fragmentos_total: number;
  fragmentos_atual: number;
  preco: number;
  saldo: number | null;
  origem?: string;
  faltando?: number;
  custoTotal?: number;
}

// Função para calcular custo para upar até 5 estrelas
function calcularCustoPara5Estrelas(ninja: Ninja): number {
  let custoTotal = 0;
  let fragmentos = ninja.fragmentos_atual;
  const preco = ninja.preco;

  // Fragmentos necessários por upgrade: índice 0 = 2⭐→3⭐, 1 = 3⭐→4⭐, 2 = 4⭐→5⭐
  const fragNecessariosPorEstrela = [50, 100, 200];

  for (let estrelas = ninja.estrelas; estrelas < 5; estrelas++) {
    const fragNecessarios = fragNecessariosPorEstrela[estrelas - 2] || 0;
    const faltando = Math.max(fragNecessarios - fragmentos, 0);
    custoTotal += faltando * preco;
    fragmentos = 0; // reinicia fragmentos após upar
  }

  return custoTotal;
}

async function gerarRelatorioNinjas() {
  const relatorio: Record<string, any> = {};

  for (const col of colecoes) {
    const snapshot = await getDocs(collection(db, col));
    const ninjas: Ninja[] = snapshot.docs.map((doc) => {
      const data = doc.data() as Ninja;
      const custoTotal = calcularCustoPara5Estrelas(data);
      const faltando = data.fragmentos_total - data.fragmentos_atual;

      // Coloca 'id' depois do spread para não ser sobrescrito
      return { ...data, faltando, custoTotal, id: doc.id };
    });

    if (ninjas.length === 0) {
      relatorio[col] = {
        totalNinjas: 0,
        fragmentosAcumulados: 0,
        fragmentosFaltando: 0,
        maisFortes: [],
        maisBaratos: [],
        maisCaros: [],
        proximosDeUpar: [],
        relampagos: [],
        custoTotal: 0,
      };
      continue;
    }

    const maisFortes = [...ninjas].sort((a, b) => b.estrelas - a.estrelas).slice(0, 3);
    const maisBaratos = [...ninjas].sort((a, b) => a.custoTotal! - b.custoTotal!).slice(0, 3);
    const maisCaros = [...ninjas].sort((a, b) => b.custoTotal! - a.custoTotal!).slice(0, 3);
    const proximosDeUpar = [...ninjas].sort((a, b) => a.faltando! - b.faltando!);
    const relampagos = ninjas.filter((n) => n.elemento === "Relâmpago");

    const custoTotalColecao = ninjas.reduce((acc, n) => acc + n.custoTotal!, 0);

    relatorio[col] = {
      totalNinjas: ninjas.length,
      fragmentosAcumulados: ninjas.reduce((acc, n) => acc + n.fragmentos_atual, 0),
      fragmentosFaltando: ninjas.reduce((acc, n) => acc + n.faltando!, 0),
      maisFortes,
      maisBaratos,
      maisCaros,
      proximosDeUpar,
      relampagos,
      custoTotal: custoTotalColecao,
    };
  }

  return relatorio;
}

// Exemplo de uso
(async () => {
  try {
    const resultado = await gerarRelatorioNinjas();
    console.log("Relatório completo:");
    console.log(JSON.stringify(resultado, null, 2));

    console.log("\nResumo de quanto vai custar upar tudo:");
    for (const col in resultado) {
      const { totalNinjas, custoTotal } = resultado[col];
      console.log(`${col.toUpperCase()}:`);
      console.log(`  Total de ninjas: ${totalNinjas}`);
      console.log(`  Custo total para upar todos: ${custoTotal}`);
    }

    const totalGeral = Object.values(resultado).reduce((acc: number, c: any) => acc + c.custoTotal, 0);
    console.log(`\nCusto total para upar TODOS os ninjas do banco: ${totalGeral}`);
  } catch (error) {
    console.error("Erro ao gerar relatório:", error);
  }
})();

