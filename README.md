# FrontEnd Fintech Project

Uma aplicação web para gerenciamento de finanças pessoais, permitindo ao usuário controlar dívidas, metas e perfil de usuário. Este projeto é focado 100% no frontend e simula um backend completo de forma persistente. Peço que leia o arquivo EXPLICACAO.txt presente no projeot por gentileza.

-----

## 🛑 Conceito Principal: O Backend Simulado

> **Atenção:** Este projeto **não requer** um backend ou banco de dados externo para ser executado.

Ele utiliza um `MockApiService` customizado que simula todas as chamadas de API (GET, POST, PUT, DELETE) e salva os dados no **`localStorage`** do seu navegador.

Isso significa que todos os dados são **persistentes**: você pode cadastrar uma nova dívida, editar seu perfil, fechar o navegador ou reiniciar o computador e, ao reabrir a aplicação, seus dados continuarão lá, exatamente como você os deixou.

## ✨ Funcionalidades (Features)

  * [x] 🔐 **Autenticação de Usuário:** Sistema de Login funcional.
  * [x] 📊 **Dashboard:** Resumo financeiro com saldo, gastos e metas principais.
  * [x] 💸 **Gerenciamento de Dívidas:**
      * Cadastro de novas dívidas.
      * Listagem de dívidas "Pendentes" e "Pagas".
      * Marcar dívida como **Paga**.
      * **Desmarcar** dívida como Paga (novo\!).
      * **Editar** informações da dívida (via modal).
      * **Excluir** uma dívida.
  * [x] 🎯 **Gerenciamento de Metas:**
      * Cadastro de novas metas financeiras.
  * [x] 👤 **Perfil de Usuário:**
      * Visualização de dados do usuário.
      * **Editar** nome de usuário, email e **senha**.

## 💻 Tech Stack

  * **React** (Interface de usuário)
  * **TypeScript** (Tipagem)
  * **Vite** (Build tool e servidor de desenvolvimento)
  * **Tailwind CSS** (Estilização)
  * **npm** (Gerenciador de pacotes)

## 🚀 Começando (Getting Started)

Siga estas instruções para rodar o projeto em sua máquina local.

### Pré-requisitos

  * [Node.js](https://nodejs.org/) (versão `v18.x` ou superior)
  * `npm` (que já vem instalado com o Node.js)

### Instalação e Execução

1.  Clone este repositório (ou baixe os arquivos):

    ```bash
    git clone  https://github.com/VictorMtsx/Fintech-frontend-project.git
    ```

2.  Navegue até o diretório do projeto:

    ```bash
    cd fintech-frontend
    ```

3.  Instale todas as dependências do projeto:

    ```bash
    npm install
    ```

4.  Inicie o servidor de desenvolvimento:

    ```bash
    npm run dev
    ```

5.  Pronto\! O projeto estará rodando localmente. Abra seu navegador e acesse:

    > [http://localhost:5173](https://www.google.com/search?q=http://localhost:5173)

## 🔑 Credenciais de Teste

Para o primeiro login, o "banco de dados" local (`localStorage`) é "semeado" (seed) com um usuário padrão. Use as seguintes credenciais para entrar:

  * **Usuário:** `carolSantos`
  * **Senha:** `123456`

Após o login, você pode ir até a página "Perfil" e alterar essa senha. A nova senha será salva e será a correta para seus próximos logins.# Fintech-frontend-project
