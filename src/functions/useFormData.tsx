import { useState, useCallback } from 'react'; 
import type { ChangeEvent } from 'react';


// Define o tipo para o estado inicial e retornado (ex: { name: '', email: '' })
type FormState = Record<string, any>;

/**
 * Hook customizado para gerenciar o estado de formulários.
 * @param initialState O estado inicial do formulário.
 * @returns Um objeto contendo o estado atual (formData) e a função de handler (handleChange).
 */
export const useFormData = (initialState: FormState) => {
    const [formData, setFormData] = useState<FormState>(initialState);

    // Usa useCallback para garantir que a função handleChange não mude
    // a cada render, o que é bom para performance e Hooks de efeito.
    const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;

        // Atualiza o estado, garantindo que o valor anterior seja preservado
        setFormData(prevFormData => ({
            ...prevFormData,
            [name]: value, // Usa o atributo 'name' do input como a chave no objeto
        }));
    }, []); // Dependências vazias, pois só depende de 'name' e 'value' do evento

    // Retorna o estado e o handler para serem usados no componente
    return {
        formData,
        handleChange,
        setFormData // Adiciona o setFormData para permitir reset/preenchimento externo
    };
};