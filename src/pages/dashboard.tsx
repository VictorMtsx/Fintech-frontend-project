import { NaviBar } from "../components/navibar";

import React, { useState, useEffect, useMemo } from 'react';
import { userService } from '../api/apiService';
import { debtService } from '../api/apiService';
import { goalService } from '../api/apiService';
import type { User, Debt, Goal } from '../types/types';

export default function Dashboard() {

    const [user, setUser] = useState<User | null>(null);
    const [debts, setDebts] = useState<Debt[]>([]);
    const [goals, setGoals] = useState<Goal[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                const [userData, allDebts, allGoals] = await Promise.all([
                    userService.getById(1),
                    debtService.getAll(),
                    goalService.getAll()
                ]);

                setUser(userData);
                setDebts(allDebts);
                setGoals(allGoals);

            } catch (err) {
                setError("Falha ao carregar os dados do dashboard.");
            } finally {
                setLoading(false);
            }
        };

        loadDashboardData();
    }, []);

    const tresDividasMaisProximas = useMemo(() => {
        return debts
            .filter(debt => !debt.isPaid)
            .sort((a, b) => new Date(a.expire).getTime() - new Date(b.expire).getTime())
            .slice(0, 3);
    }, [debts]);

    const totalGastos = useMemo(() => {
        return debts.reduce((acc, debt) => acc + debt.costs, 0);
    }, [debts]);

    const metaPrincipal = goals[0] || null;

    const handleRemoveGoal = async (id: number) => {
        if (!window.confirm("Você tem certeza?")) return;

        try {
            await goalService.delete(id);

            setGoals(currentGoals => currentGoals.filter(goal => goal.id !== id));
            alert("Meta removida!");

        } catch (err) {
            alert("Erro ao remover a meta.");
        }
    };

    if (loading) {
        return <div className="w-full h-full flex items-center justify-center"><p>Carregando...</p></div>;
    }

    if (error) {
        return <div className="w-full h-full flex items-center justify-center"><p>{error}</p></div>;
    }

    if (!user) {
        return <div className="w-full h-full flex items-center justify-center"><p>Usuário não encontrado.</p></div>;
    }

    return (
        <main className="w-full h-full flex flex-col items-center justify-between pb-10">
            <div className="w-10/12 h-[80%] mt-16 flex flex-row items-center justify-around gap-10 p-10 bg-zinc-200 rounded-3xl shadow-xl border-2 border-zinc-300">

                <div className="w-1/3 h-1/3 flex flex-col items-center justify-center gap-4 bg-zinc-100 rounded-3xl">
                    <p className=" text-2xl font-bold">{user.name}</p>
                    <p className="text-lg">{"R$ " + user.accountBalance.toFixed(2)}</p>
                    <p className="text-lg">{"Gastos " + "R$ " + totalGastos.toFixed(2)}</p>
                </div>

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
                                        onClick={() => handleRemoveGoal(metaPrincipal.id)}
                                    >
                                        Alcançada
                                    </button>
                                    <button
                                        className=" w-1/3 bg-red-500 text-white rounded-md"
                                        onClick={() => handleRemoveGoal(metaPrincipal.id)}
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