import express from 'express';
import cursoController from '../controllers/cursoController.js';

const router = express.Router();

router.get('/cursos',(req, res) => cursoController.index(req, res));
//router.get('/:id', cursoController.show);
//router.post('/', cursoController.store);
//router.put('/:id', cursoController.update);
//router.delete('/:id', cursoController.delete);

export default router;