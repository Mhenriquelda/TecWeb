import express from 'express';
import cursoRoutes from './app/routes/CursoRoutes.js';

const app = express();

// Middleware basicos
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

//healthcheck
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

// Rotas
app.use(cursoRoutes);

//404 - rota não encontrada
app.use((req, res, next) => {
    return res.status(404).json({ message: 'Rota não encontrada' });
});

app.use('/cursos', cursoRoutes);

export default app;