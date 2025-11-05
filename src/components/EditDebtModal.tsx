// src/components/EditDebtModal.tsx

import React, { useState } from 'react';
import { useFormData } from '../functions/useFormData'; // Seu hook
import { debtService } from '../api/apiService';
import type { Debt } from '../types/types';
import FormField from './form/sectionFields'; // Seu componente de formulário
import Button from './form/button';

// 1. Definir as Props que o modal vai receber
interface EditDebtModalProps {
    debt: Debt; // A dívida que será editada
    onClose: () => void; // Função para fechar o modal
    onSave: (updatedDebt: Debt) => void; // Função para avisar o pai que salvou
}

export const EditDebtModal: React.FC<EditDebtModalProps> = ({ debt, onClose, onSave }) => {

    // 2. Usar seu hook para gerenciar o formulário
    // O estado inicial é a própria dívida que recebemos!
    const { formData, handleChange } = useFormData(debt);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // 3. Função de Submit (Salvar Edições)
    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Prepara os dados. Garante que 'costs' seja um número.
            const dataToSave: Debt = {
                ...formData,
                costs: Number(formData.costs),
                id: debt.id, // assuming `debt` has an `id` property
                name: debt.name, // assuming `debt` has a `name` property
                description: debt.description, // assuming `debt` has a `description` property
                cratedAt: debt.cratedAt, // assuming `debt` has a `cratedAt` property
                isPaid: debt.isPaid,
                expire: debt.expire
            };

            // Chama o serviço de API para ATUALIZAR
            const updatedDebt = await debtService.update(debt.id, dataToSave);

            // 4. Avisa o componente "Pai" (Expenses) sobre a mudança
            onSave(updatedDebt);

        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    // 5. JSX do Modal (Um overlay e o formulário no centro)
    return (
        // Overlay (fundo escuro)
        <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={onClose} // Fecha ao clicar fora
        >
            {/* Conteúdo do Modal */}
            <form
                className="w-1/3 bg-zinc-200 p-8 rounded-2xl shadow-xl flex flex-col gap-6"
                onSubmit={handleSubmit}
                onClick={e => e.stopPropagation()} // Impede de fechar ao clicar *dentro*
            >
                <h2 className="text-2xl font-bold text-center">Editar Dívida</h2>

                <FormField
                    labelText="Nome"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <FormField
                    labelText="Valor"
                    name="costs"
                    type="number"
                    value={formData.costs}
                    onChange={handleChange}
                />

                <FormField
                    labelText="Descrição"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                />

                <FormField
                    labelText="Vencimento"
                    name="expire"
                    type="date"
                    value={formData.expire}
                    onChange={handleChange}
                />

                <div className="flex justify-end gap-4 mt-4">
                    <Button
                        label="Cancelar"
                        type="button"
                        onClick={onClose}
                        className="bg-gray-500 hover:bg-gray-600" // (adicionar/ajustar classes)
                    />
                    <Button
                        label={loading ? "Salvando..." : "Salvar"}
                        type="submit"
                        disabled={loading}
                    />
                </div>
                {error && <p className="text-red-500 text-center">{error}</p>}
            </form>
        </div>
    );
};