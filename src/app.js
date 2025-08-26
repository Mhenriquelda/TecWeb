import express from 'express'
import conexao from '../infra/conexao.js'

const app = express()

// Indica para o express ler o body da requisição como JSON
app.use(express.json())

// --- CRUD ---

// READ - LER TODOS OS CURSOS
app.get('/cursos', (req, res) => {
    const sql = "SELECT * FROM curso;"
    conexao.query(sql, (error, result) => {
        if (error) {
            // Se der erro, retorna status 404 com o erro
            res.status(404).json({ 'erro': error })
        } else {
            // Se funcionar, retorna status 200 com os resultados
            res.status(200).json(result)
        }
    })
})

// READ - LER CURSO POR ID
app.get('/cursos/:id', (req, res) => {
    const id = req.params.id
    const sql = "SELECT * FROM curso WHERE id=?;"
    // O segundo parâmetro do query é o valor que substituirá o '?' na query SQL
    conexao.query(sql, id, (error, result) => {
        if (error) {
            res.status(404).json({ 'erro': error })
        } else {
            // Retorna o primeiro item do array (ou vazio se não encontrar)
            res.status(200).json(result[0] || {})
        }
    })
})

// CREATE - CRIAR UM NOVO CURSO
app.post('/cursos', (req, res) => {
    const curso = req.body
    const sql = "INSERT INTO curso SET ?;"
    // O req.body (que deve ser um objeto JSON) é passado para criar o novo registro
    conexao.query(sql, curso, (error, result) => {
        if (error) {
            res.status(400).json({ 'erro': error })
        } else {
            // Retorna status 201 (Created) e uma mensagem de sucesso
            res.status(201).json({ "mensagem": "Curso cadastrado com sucesso!", "id_novo_curso": result.insertId })
        }
    })
})

// UPDATE - ATUALIZAR UM CURSO POR ID
app.put('/cursos/:id', (req, res) => {
    const id = req.params.id
    const curso = req.body
    const sql = "UPDATE curso SET ? WHERE id=?;"
    // O segundo parâmetro do query é um array com os valores que substituirão os '?' na ordem
    conexao.query(sql, [curso, id], (error, result) => {
        if (error) {
            res.status(400).json({ 'erro': error })
        } else {
            res.status(200).json({ "mensagem": `Curso com id ${id} atualizado com sucesso!` })
        }
    })
})

// DELETE - EXCLUIR UM CURSO POR ID
app.delete('/cursos/:id', (req, res) => {
    const id = req.params.id
    const sql = "DELETE FROM curso WHERE id=?;"
    conexao.query(sql, id, (error, result) => {
        if (error) {
            res.status(404).json({ 'erro': error })
        } else {
            res.status(200).json({ "mensagem": `Curso com id ${id} excluído com sucesso!` })
        }
    })
})

export default app