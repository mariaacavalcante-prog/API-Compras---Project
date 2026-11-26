
// ROUTES - MARIA ALICE

import express from 'express';

import {
    listar,
    buscarCnpj,
    buscarGrupo,
    maiorCompra,
    inserir,
    alterar,
    remover
} from '../controllers/fornecedorController.js';

const router = express.Router();

router.get('/', listar);
router.get('/maior-vcompras', maiorCompra);
router.get('/cnpj/:cnpj', buscarCnpj);
router.get('/grupo/:grupo', buscarGrupo);

router.post('/', inserir);
router.put('/:id', alterar);
router.delete('/:id', remover);

export default router;
