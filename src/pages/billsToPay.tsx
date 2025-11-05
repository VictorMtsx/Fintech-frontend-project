

import React, { useState } from 'react'; // <-- 1. Importar o useState
import { NaviBar } from "../components/navibar";
import Button from "../components/form/button";
import FormField from "../components/form/sectionFields";
import { useFormData } from "../functions/useFormData";

// --- 3. IMPORTAR OS NOSSOS SERVIÇOS DE API ---
import { debtService } from '../api/apiService';
import { goalService } from '../api/apiService';

export default function BillsToPay() {

    // --- 4. ESTADO PARA O FORMULÁRIO DE DÍVIDAS ---
    // Define o estado inicial para o formulário de dívidas
    const initialDebtState = {
        name: '',
        cost: 0, // É melhor usar 0 para campos numéricos
        description: '',
        date: '' // Este será o 'expire'
    };

    // Chama o hook UMA VEZ para as dívidas
    const {
        formData: debtFormData,
        handleChange: handleDebtChange,
        setFormData: setDebtFormData
    } = useFormData(initialDebtState);

    // Estados de UI (Loading/Error) para o formulário de DÍVIDAS
    const [debtLoading, setDebtLoading] = useState(false);
    const [debtError, setDebtError] = useState<string | null>(null);


    // --- 5. ESTADO PARA O FORMULÁRIO DE METAS ---
    // Define o estado inicial para o formulário de metas
    const initialGoalState = {
        name: '',
        cost: 0,
        description: '',
        date: '' // Este será o 'goalDate'
    };

    // Chama o hook UMA SEGUNDA VEZ para as metas
    const {
        formData: goalFormData,
        handleChange: handleGoalChange,
        setFormData: setGoalFormData
    } = useFormData(initialGoalState);

    // Estados de UI (Loading/Error) para o formulário de METAS
    const [goalLoading, setGoalLoading] = useState(false);
    const [goalError, setGoalError] = useState<string | null>(null);


    // --- 6. FUNÇÃO DE SUBMIT PARA DÍVIDAS ---
    const handleDebtSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setDebtLoading(true);
        setDebtError(null);

        try {
            // Prepara o objeto para a API, mapeando os nomes
            const newDebtData = {
                name: debtFormData.name,
                costs: Number(debtFormData.cost), // Converte para número
                description: debtFormData.description,
                expire: debtFormData.date, // Mapeia 'date' para 'expire'
                isPaid: false, // Adiciona campos padrão
                cratedAt: new Date().toISOString()
            };

            // Chama o serviço de DÍVIDA
            const createdDebt = await debtService.create(newDebtData);
            alert(`Dívida "${createdDebt.name}" criada com sucesso!`);
            setDebtFormData(initialDebtState); // Limpa o formulário

        } catch (err) {
            setDebtError((err as Error).message);
        } finally {
            setDebtLoading(false);
        }
    };

    // --- 7. FUNÇÃO DE SUBMIT PARA METAS ---
    const handleGoalSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setGoalLoading(true);
        setGoalError(null);

        try {
            // Prepara o objeto para a API, mapeando os nomes
            const newGoalData = {
                name: goalFormData.name,
                costs: Number(goalFormData.cost), // Converte para número
                description: goalFormData.description,
                goalDate: goalFormData.date, // Mapeia 'date' para 'goalDate'
                currentValue: 0, // Adiciona campos padrão
                cratedAt: new Date().toISOString()
            };

            // Chama o serviço de META
            const createdGoal = await goalService.create(newGoalData);
            alert(`Meta "${createdGoal.name}" criada com sucesso!`);
            setGoalFormData(initialGoalState); // Limpa o formulário

        } catch (err) {
            setGoalError((err as Error).message);
        } finally {
            setGoalLoading(false);
        }
    };


    // --- 8. ATUALIZAR O JSX ---
    return (
        <div className="w-full h-full flex-col items-center justify-around pb-10">
            <main className="w-full h-[80dvh] mt-10 flex flex-row items-center justify-center gap-10">

                {/* --- Formulário de Dívida --- */}
                <form
                    className="w-1/3 h-auto flex flex-col items-center justify-center gap-10 p-10 bg-zinc-200 rounded-3xl shadow-xl border-2 border-zinc-300"
                    onSubmit={handleDebtSubmit} // <-- Ligar submit
                >
                    <h1 className="text-2xl font-bold">Adicione uma nova dívida</h1>

                    <FormField labelText="Nome" name="name" placeholder="Qual a dívida?"
                        value={debtFormData.name} // <-- Usar estado de DÍVIDA
                        onChange={handleDebtChange} // <-- Usar handler de DÍVIDA
                    />
                    <FormField labelText="Valor" name="cost" type="number" placeholder="Qual o valor?"
                        value={debtFormData.cost} // <-- Usar estado de DÍVIDA
                        onChange={handleDebtChange} // <-- Usar handler de DÍVIDA
                    />
                    <FormField labelText="Descrição" name="description" placeholder="Adicione uma descricao!"
                        value={debtFormData.description} // <-- Usar estado de DÍVIDA
                        onChange={handleDebtChange} // <-- Usar handler de DÍVIDA
                    />
                    <FormField labelText="Data" name="date" type="date" placeholder="Qual a data de vencimento?"
                        value={debtFormData.date} // <-- Usar estado de DÍVIDA
                        onChange={handleDebtChange} // <-- Usar handler de DÍVIDA
                    />

                    <Button
                        type="submit"
                        label={debtLoading ? "Salvando..." : "Salvar"}
                    />
                    {debtError && <p className="text-red-500">{debtError}</p>}
                </form>

                <form
                    className="w-1/3 h-auto flex flex-col items-center justify-center gap-10 p-10 bg-zinc-200 rounded-3xl shadow-xl border-2 border-zinc-300"
                    onSubmit={handleGoalSubmit} // <-- Ligar submit
                >
                    <h1 className="text-2xl font-bold">Adicione uma nova meta!</h1>

                    <FormField labelText="Nome" name="name" placeholder="Qual a sua meta?"
                        value={goalFormData.name} // <-- Usar estado de META
                        onChange={handleGoalChange} // <-- Usar handler de META
                    />
                    <FormField labelText="Valor" name="cost" type="number" placeholder="Qual o valor?"
                        value={goalFormData.cost} // <-- Usar estado de META
                        onChange={handleGoalChange} // <-- Usar handler de META
                    />
                    <FormField labelText="Descrição" name="description" placeholder="Adicione uma descricao!"
                        value={goalFormData.description} // <-- Usar estado de META
                        onChange={handleGoalChange} // <-- Usar handler de META
                    />
                    <FormField labelText="Data" name="date" type="date" placeholder="Até quando voce quer atingi-la?"
                        value={goalFormData.date} // <-- Usar estado de META
                        onChange={handleGoalChange} // <-- Usar handler de META
                    />

                    <Button
                        type="submit"
                        label={goalLoading ? "Salvando..." : "Salvar"}
                    />
                    {goalError && <p className="text-red-500">{goalError}</p>}
                </form>

            </main>

            <div className="w-full flex flex-row items-center justify-center">
                <NaviBar />
            </div>
        </div>
    );
}