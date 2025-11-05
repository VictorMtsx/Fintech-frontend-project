import React, { useState } from 'react';
import { NaviBar } from "../components/navibar";
import Button from "../components/form/button";
import FormField from "../components/form/sectionFields";
import { useFormData } from "../functions/useFormData";

import { debtService } from '../api/apiService';
import { goalService } from '../api/apiService';

export default function BillsToPay() {

    const initialDebtState = {
        name: '',
        cost: 0,
        description: '',
        date: ''
    };

    const {
        formData: debtFormData,
        handleChange: handleDebtChange,
        setFormData: setDebtFormData
    } = useFormData(initialDebtState);

    const [debtLoading, setDebtLoading] = useState(false);
    const [debtError, setDebtError] = useState<string | null>(null);


    const initialGoalState = {
        name: '',
        cost: 0,
        description: '',
        date: ''
    };

    const {
        formData: goalFormData,
        handleChange: handleGoalChange,
        setFormData: setGoalFormData
    } = useFormData(initialGoalState);

    const [goalLoading, setGoalLoading] = useState(false);
    const [goalError, setGoalError] = useState<string | null>(null);


    const handleDebtSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setDebtLoading(true);
        setDebtError(null);

        try {
            const newDebtData = {
                name: debtFormData.name,
                costs: Number(debtFormData.cost),
                description: debtFormData.description,
                expire: debtFormData.date,
                isPaid: false,
                cratedAt: new Date().toISOString()
            };

            const createdDebt = await debtService.create(newDebtData);
            alert(`Dívida "${createdDebt.name}" criada com sucesso!`);
            setDebtFormData(initialDebtState);

        } catch (err) {
            setDebtError((err as Error).message);
        } finally {
            setDebtLoading(false);
        }
    };

    const handleGoalSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setGoalLoading(true);
        setGoalError(null);

        try {
            const newGoalData = {
                name: goalFormData.name,
                costs: Number(goalFormData.cost),
                description: goalFormData.description,
                goalDate: goalFormData.date,
                currentValue: 0,
                cratedAt: new Date().toISOString()
            };

            const createdGoal = await goalService.create(newGoalData);
            alert(`Meta "${createdGoal.name}" criada com sucesso!`);
            setGoalFormData(initialGoalState);

        } catch (err) {
            setGoalError((err as Error).message);
        } finally {
            setGoalLoading(false);
        }
    };


    return (
        <div className="w-full h-full flex-col items-center justify-around pb-10">
            <main className="w-full h-[80dvh] mt-10 flex flex-row items-center justify-center gap-10">

                <form
                    className="w-1/3 h-auto flex flex-col items-center justify-center gap-10 p-10 bg-zinc-200 rounded-3xl shadow-xl border-2 border-zinc-300"
                    onSubmit={handleDebtSubmit}
                >
                    <h1 className="text-2xl font-bold">Adicione uma nova dívida</h1>

                    <FormField labelText="Nome" name="name" placeholder="Qual a dívida?"
                        value={debtFormData.name}
                        onChange={handleDebtChange}
                    />
                    <FormField labelText="Valor" name="cost" type="number" placeholder="Qual o valor?"
                        value={debtFormData.cost}
                        onChange={handleDebtChange}
                    />
                    <FormField labelText="Descrição" name="description" placeholder="Adicione uma descricao!"
                        value={debtFormData.description}
                        onChange={handleDebtChange}
                    />
                    <FormField labelText="Data" name="date" type="date" placeholder="Qual a data de vencimento?"
                        value={debtFormData.date}
                        onChange={handleDebtChange}
                    />

                    <Button
                        type="submit"
                        label={debtLoading ? "Salvando..." : "Salvar"}
                    />
                    {debtError && <p className="text-red-500">{debtError}</p>}
                </form>

                <form
                    className="w-1/3 h-auto flex flex-col items-center justify-center gap-10 p-10 bg-zinc-200 rounded-3xl shadow-xl border-2 border-zinc-300"
                    onSubmit={handleGoalSubmit}
                >
                    <h1 className="text-2xl font-bold">Adicione uma nova meta!</h1>

                    <FormField labelText="Nome" name="name" placeholder="Qual a sua meta?"
                        value={goalFormData.name}
                        onChange={handleGoalChange}
                    />
                    <FormField labelText="Valor" name="cost" type="number" placeholder="Qual o valor?"
                        value={goalFormData.cost}
                        onChange={handleGoalChange}
                    />
                    <FormField labelText="Descrição" name="description" placeholder="Adicione uma descricao!"
                        value={goalFormData.description}
                        onChange={handleGoalChange}
                    />
                    <FormField labelText="Data" name="date" type="date" placeholder="Até quando voce quer atingi-la?"
                        value={goalFormData.date}
                        onChange={handleGoalChange}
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