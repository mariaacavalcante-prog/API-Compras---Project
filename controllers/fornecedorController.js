// CONTROLLER - MARIA ALICE
import * as model from '../models/fornecedorModel.js';

// GET - Listar todos
export const listar = (req, res) => {
    res.json(model.listarTodos());
};

// GET - Buscar por CNPJ
export const buscarCnpj = (req, res) => {
    const fornecedor = model.buscarPorCnpj(req.params.cnpj);

    if (!fornecedor) {
        return res.status(404).json({
            mensagem: "Fornecedor não encontrado"
        });
    }

    res.json(fornecedor);
};

// GET - Buscar por grupo
export const buscarGrupo = (req, res) => {
    const resultado = model.buscarPorGrupo(req.params.grupo);

    if (resultado.length === 0) {
        return res.status(404).json({
            mensagem: "Nenhum fornecedor encontrado nesse grupo"
        });
    }

    res.json(resultado);
};

// GET - Maior valor de compras
export const maiorCompra = (req, res) => {
    const fornecedor = model.buscarMaiorCompra();

    if (!fornecedor) {
        return res.status(404).json({
            mensagem: "Nenhum fornecedor cadastrado"
        });
    }

    res.json(fornecedor);
};

// POST - Adicionar fornecedor
export const inserir = (req, res) => {
    const { fornecedor, cnpj, grupo, vcompras } = req.body;

    if (!fornecedor || !cnpj || !grupo || vcompras === undefined) {
        return res.status(400).json({
            mensagem: "Preencha todos os campos"
        });
    }

    const novoFornecedor = model.adicionar({
        fornecedor,
        cnpj,
        grupo,
        vcompras
    });

    res.status(201).json(novoFornecedor);
};

// PUT - Alterar fornecedor
export const alterar = (req, res) => {
    const id = Number(req.params.id);

    const fornecedor = model.atualizar(id, req.body);

    if (!fornecedor) {
        return res.status(404).json({
            mensagem: "Fornecedor não encontrado"
        });
    }

    res.json({
        mensagem: "Fornecedor alterado com sucesso",
        fornecedor
    });
};

// DELETE - Deletar fornecedor
export const remover = (req, res) => {
    const id = Number(req.params.id);

    const fornecedor = model.deletar(id);

    if (!fornecedor) {
        return res.status(404).json({
            mensagem: "Fornecedor não encontrado"
        });
    }

    res.json({
        mensagem: "Fornecedor deletado com sucesso",
        fornecedor
    });
};
