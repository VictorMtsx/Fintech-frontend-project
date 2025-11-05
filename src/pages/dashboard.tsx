import { NaviBar } from "../components/navibar";
// import userExample from "../../userData"; // <-- Não precisamos mais do mock estático

// --- 1. NOSSAS IMPORTAÇÕES ---
import React, { useState, useEffect, useMemo } from 'react';
import { userService } from '../api/apiService'; // Nosso serviço de usuário
import { debtService } from '../api/apiService'; // Nosso serviço de dívidas
import { goalService } from '../api/apiService'; // Nosso serviço de metas
import type { User, Debt, Goal } from '../types/types'; // Nossos tipos

export default function Dashboard() {

    // --- 2. ESTADOS LOCAIS ---
    // Precisamos de "caixas" (estados) para guardar os dados que vêm da API
    const [user, setUser] = useState<User | null>(null); // Começa como nulo
    const [debts, setDebts] = useState<Debt[]>([]); // Começa como lista vazia
    const [goals, setGoals] = useState<Goal[]>([]); // Começa como lista vazia

    const [loading, setLoading] = useState(true); // Começa carregando
    const [error, setError] = useState<string | null>(null);

    // --- 3. useEffect PARA BUSCAR DADOS ---
    // Isso roda UMA VEZ, assim que o componente é montado na tela.
    useEffect(() => {
        // Criamos uma função async interna para poder usar 'await'
        const loadDashboardData = async () => {
            try {
                // Para ser eficiente, buscamos tudo em paralelo
                const [userData, allDebts, allGoals] = await Promise.all([
                    userService.getById(1), // Busca o usuário (assumindo ID 1)
                    debtService.getAll(),   // Busca TODAS as dívidas
                    goalService.getAll()    // Busca TODAS as metas
                ]);

                // Guarda os dados nos nossos estados locais
                setUser(userData);
                setDebts(allDebts);
                setGoals(allGoals);

            } catch (err) {
                setError("Falha ao carregar os dados do dashboard.");
            } finally {
                setLoading(false); // Terminou de carregar (com sucesso ou falha)
            }
        };

        loadDashboardData(); // Executa a função
    }, []); // O array vazio `[]` garante que isso rode só uma vez

    // --- 4. CÁLCULOS DERIVADOS (com useMemo) ---
    // Usamos 'useMemo' para que esses cálculos só rodem quando os dados mudarem.

    // Lógica CORRETA para as 3 dívidas mais próximas
    const tresDividasMaisProximas = useMemo(() => {
        return debts
            .filter(debt => !debt.isPaid) // 1. Pega só as não pagas
            .sort((a, b) => new Date(a.expire).getTime() - new Date(b.expire).getTime()) // 2. Ordena pela data de vencimento
            .slice(0, 3); // 3. Pega as 3 primeiras
    }, [debts]); // Só recalcula se [debts] mudar

    // Lógica para o Gasto Total (Soma de todas as dívidas)
    const totalGastos = useMemo(() => {
        return debts.reduce((acc, debt) => acc + debt.costs, 0);
    }, [debts]); // Só recalcula se [debts] mudar

    // Pega a primeira meta da lista para exibir
    const metaPrincipal = goals[0] || null; // Pega a primeira ou é nulo

    // --- 5. FUNÇÕES DE AÇÃO (HANDLERS) ---

    // Função para remover a meta (serve para "Excluir" e "Alcançada")
    const handleRemoveGoal = async (id: number) => {
        if (!window.confirm("Você tem certeza?")) return; // Confirmação

        try {
            await goalService.delete(id); // 1. Deleta na "API"

            // 2. Remove do estado local (sem precisar recarregar a página)
            setGoals(currentGoals => currentGoals.filter(goal => goal.id !== id));
            alert("Meta removida!");

        } catch (err) {
            alert("Erro ao remover a meta.");
        }
    };

    // --- 6. RENDERIZAÇÃO (JSX) ---

    // Mostra feedback de carregamento
    if (loading) {
        return <div className="w-full h-full flex items-center justify-center"><p>Carregando...</p></div>;
    }

    // Mostra feedback de erro
    if (error) {
        return <div className="w-full h-full flex items-center justify-center"><p>{error}</p></div>;
    }

    // Se o usuário não for encontrado (pouco provável, mas bom verificar)
    if (!user) {
        return <div className="w-full h-full flex items-center justify-center"><p>Usuário não encontrado.</p></div>;
    }

    // O JSX final, agora usando os DADOS DO ESTADO
    return (
        <main className="w-full h-full flex flex-col items-center justify-between pb-10">
            <div className="w-10/12 h-[80%] mt-16 flex flex-row items-center justify-around gap-10 p-10 bg-zinc-200 rounded-3xl shadow-xl border-2 border-zinc-300">

                {/* Card do Usuário */}
                <div className="w-1/3 h-1/3 flex flex-col items-center justify-center gap-4 bg-zinc-100 rounded-3xl">
                    <p className=" text-2xl font-bold">{user.name}</p>
                    <p className="text-lg">{"R$ " + user.accountBalance.toFixed(2)}</p>
                    <p className="text-lg">{"Gastos " + "R$ " + totalGastos.toFixed(2)}</p>
                </div>

                {/* Card de Próximos Pagamentos */}
                <div className="w-1/3 h-1/3 flex flex-col items-center justify-center gap-4 bg-zinc-100 rounded-3xl">
                    <h1 className=" text-2xl font-bold">Próximos Pagamentos</h1>
                    <div className="">
                        {tresDividasMaisProximas.length > 0 ? (
                            tresDividasMaisProximas.map(item => (
                                <div key={item.id} className="flex flex-row items-center justify-between gap-4">
                                    <p>{item.name}</p>
                                    <p>{"R$ " + item.costs.toFixed(2)}</p>
                                    <p>{item.expire}</p>
                                </div>
                            ))
                        ) : (
                            <p>Nenhuma dívida pendente!</p>
                        )}
                    </div>
                </div>

                {/* Card de Meta */}
                <div className="w-1/3 h-auto flex flex-col items-center justify-center gap-4 bg-zinc-100 rounded-3xl py-4">
                    <h1 className="">Meta</h1>
                    <div className=" w-full h-full flex flex-col items-center justify-center">
                        {metaPrincipal ? (
                            <div className="w-full h-full flex flex-col items-center justify-between">
                                <p className="font-bold text-lg">{metaPrincipal.name}</p>
                                <p>{metaPrincipal.description}</p>
                                <p>{"R$ " + metaPrincipal.costs.toFixed(2)}</p>
                                <p>{metaPrincipal.goalDate}</p>

                                <div className="w-full h-full flex flex-row items-center justify-center gap-4">
                                    <button
                                        className=" w-1/3 bg-green-500 text-white rounded-md"
                                        onClick={() => handleRemoveGoal(metaPrincipal.id)} // <-- LIGA A FUNÇÃO
                                    >
                                        Alcançada
                                    </button>
                                    <button
                                        className=" w-1/3 bg-red-500 text-white rounded-md"
                                        onClick={() => handleRemoveGoal(metaPrincipal.id)} // <-- LIGA A FUNÇÃO
                                    >
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <p>Nenhuma meta cadastrada.</p>
                        )}
                    </div>
                </div>

            </div>
            <NaviBar />
        </main>
    );
}