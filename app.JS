import express from 'express';
import fornecedorRoutes from './routes/fornecedorRoutes.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/fornecedores', fornecedorRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
