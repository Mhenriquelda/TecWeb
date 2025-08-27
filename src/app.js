import express from 'express'
import conexao from './app/database/conexao.js'
import cursoController from './app/controllers/cursoController.js'

const app = express()

// Indica para o express ler o body da requisição como JSON
app.use(express.json())

app.get('/cursos',cursoController.index)
    

// READ - LER CURSO POR ID
app.get('/cursos', cursoController.show)

// CREATE - CRIAR UM NOVO CURSO
app.post('/cursos', cursoController.store)

// UPDATE - ATUALIZAR UM CURSO POR ID
app.put('/cursos', cursoController.update)
    

// DELETE - EXCLUIR UM CURSO POR ID
app.delete('/cursos', cursoController.delete)
    
export default app