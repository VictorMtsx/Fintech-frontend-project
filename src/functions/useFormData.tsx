import { useState, useCallback } from 'react'; 
import type { ChangeEvent } from 'react';


type FormState = Record<string, any>;

export const useFormData = (initialState: FormState) => {
    const [formData, setFormData] = useState<FormState>(initialState);

    const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;

        setFormData(prevFormData => ({
            ...prevFormData,
            [name]: value,
        }));
    }, []);

    return {
        formData,
        handleChange,
        setFormData
    };
};