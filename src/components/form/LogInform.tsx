
import React, { useState } from 'react';
import { useFormData } from '../../functions/useFormData';
import { userService } from '../../api/apiService';
import { useNavigate } from 'react-router-dom';
import FormField from '../../components/form/sectionFields';
import Button from '../../components/form/button';

export default function LoginForm() {

    const { formData, handleChange } = useFormData({
        username: '',
        password: ''
    });

=    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate(); // Hook para navegar entre páginas

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // 4. BUSCA os dados do "banco de dados" (localStorage)
            const allUsers = await userService.getAll();

            // 5. PROCURA pelo usuário que bate com o username digitado
            const foundUser = allUsers.find(
                user => user.username === formData.username
            );

            // 6. COMPARA a senha
            // Verifica se o usuário foi encontrado E se a senha dele é igual à digitada
            if (foundUser && foundUser.password === formData.password) {
                // SUCESSO!
                alert(`Login bem-sucedido, ${foundUser.name}!`);

                // Redireciona para o dashboard
                navigate('/dashboard');
            } else {
                setError('Usuário ou senha inválidos.');
            }

        } catch (err) {
            setError('Erro ao tentar fazer login. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full h-screen flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="w-1/3 h-auto flex flex-col items-center justify-center gap-10 p-10 bg-zinc-200 rounded-3xl shadow-xl border-2 border-zinc-300"
            >
                <h1 className="text-2xl font-bold">Login</h1>

                <FormField
                    labelText="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Seu usuário"
                />

                <FormField
                    labelText="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Sua senha"
                />

                <Button
                    type="submit"
                    label={loading ? "Entrando..." : "Entrar"}
                    disabled={loading}
                />

                {error && <p className="text-red-500 text-center">{error}</p>}

            </form>
        </div>
    );
}