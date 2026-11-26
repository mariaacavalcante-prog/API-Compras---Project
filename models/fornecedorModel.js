// MODEL - MARIA ALICE
const fornecedores = [
    {
        id: 1,
        fornecedor: "Joao e Filhos Cia Ltda",
        cnpj: "12456789000102",
        grupo: "F2",
        vcompras: 335000.00
    },
    {
        id: 2,
        fornecedor: "Maria Eduarda Bolinhos Ltda",
        cnpj: "13456789000103",
        grupo: "F1",
        vcompras: 155000.00
    },
    {
        id: 3,
        fornecedor: "Sophia Look Ltda",
        cnpj: "14567890000104",
        grupo: "F2",
        vcompras: 676700.00
    },
    {
        id: 4,
        fornecedor: "Maria Doces Ltda",
        cnpj: "15678901000105",
        grupo: "F2",
        vcompras: 186700.00
    },
    {
        id: 5,
        fornecedor: "Felipe Pastelaria Ltda",
        cnpj: "16789012000106",
        grupo: "F3",
        vcompras: 423000.00
    }
];

export const listarTodos = () => {
    return fornecedores;
};

export const buscarPorCnpj = (cnpj) => {
    return fornecedores.find(item => item.cnpj === cnpj);
};

export const buscarPorGrupo = (grupo) => {
    return fornecedores.filter(item => item.grupo === grupo);
};

export const buscarMaiorCompra = () => {
    if (fornecedores.length === 0) return null;

    return fornecedores.reduce((maior, atual) =>
        atual.vcompras > maior.vcompras ? atual : maior
    );
};

export const adicionar = (dados) => {
    const novoFornecedor = {
        id: fornecedores.length > 0
            ? Math.max(...fornecedores.map(item => item.id)) + 1
            : 1,
        ...dados
    };

    fornecedores.push(novoFornecedor);
    return novoFornecedor;
};

export const atualizar = (id, dados) => {
    const fornecedor = fornecedores.find(item => item.id === id);

    if (!fornecedor) return null;

    Object.assign(fornecedor, dados);

    return fornecedor;
};

export const deletar = (id) => {
    const indice = fornecedores.findIndex(item => item.id === id);

    if (indice === -1) return null;

    return fornecedores.splice(indice, 1)[0];
};
