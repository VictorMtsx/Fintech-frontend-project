const userExample = {
    id: 1,
    name: "Carolina Silva Santos",
    username: "carolSantos",
    email: "carol.ss@exemplo.com",
    password: "123456",
    accountBalance: 4500.89,
    debts: [
        {
            id: 201,
            name: "Aluguel - Novembro",
            costs: 2100.00,
            description: "Pagamento de aluguel residencial",
            cratedAt: "2025-10-25",
            expire: "2025-11-05",
            isPaid: true
        },
        {
            id: 202,
            name: "Cartão de Crédito - Visa",
            costs: 855.30,
            description: "Fatura de compras do mês",
            cratedAt: "2025-10-15",
            expire: "2025-11-20",
            isPaid: false
        },
        {
            id: 203,
            name: "Empréstimo Pessoal",
            costs: 350.50,
            description: "Parcela #12 de 36",
            cratedAt: "2025-09-30",
            expire: "2025-11-01",
            isPaid: false
        },
        {
            id: 204,
            name: "Conta de Luz",
            costs: 189.90,
            description: "Consumo de Outubro",
            cratedAt: "2025-10-20",
            expire: "2025-11-15",
            isPaid: false
        },
        
    ],
    goals: {
        0 :{
            id: 1,
            name: "Aluguel",
            description: "juntar R$ 1.000,00 para pagar o aluguel",
            cratedAt: "2025-10-25",
            goalDate: "2025-11-05",
            currentValue: 1000.00,
            costs: 2100.00
        },
    }
};

export default userExample