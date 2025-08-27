// ...existing code...
import conexao from '../database/conexao.js'

class CursoController {
    // Listar todos os cursos
    index(req, res) {
        const sql = "SELECT * FROM curso;"
        conexao.query(sql, (error, result) => {
            if (error) {
                res.status(404).json({ 'erro': error })
            } else {
                res.status(200).json(result)
            }
        })
    }

    // Listar curso por id
    show(req, res) {
        const id = req.params.id
        const sql = "SELECT * FROM curso WHERE id=?;"
        conexao.query(sql, id, (error, result) => {
            if (error) {
                res.status(404).json({ 'erro': error })
            } else {
                res.status(200).json(result[0] || {})
            }
        })
    }

    // Criar novo curso
    store(req, res) {
        const curso = req.body
        const sql = "INSERT INTO curso SET ?;"
        conexao.query(sql, curso, (error, result) => {
            if (error) {
                res.status(400).json({ 'erro': error })
            } else {
                res.status(201).json({ "mensagem": "Curso cadastrado com sucesso!", "id_novo_curso": result.insertId })
            }
        })
    }

    // Atualizar curso existente
    update(req, res) {
        const id = req.params.id
        const curso = req.body
        const sql = "UPDATE curso SET ? WHERE id=?;"
        conexao.query(sql, [curso, id], (error, result) => {
            if (error) {
                res.status(400).json({ 'erro': error })
            } else {
                res.status(200).json({ "mensagem": `Curso com id ${id} atualizado com sucesso!` })
            }
        })
    }

    // Excluir curso
    delete(req, res) {
        const id = req.params.id
        const sql = "DELETE FROM curso WHERE id=?;"
        conexao.query(sql, id, (error, result) => {
            if (error) {
                res.status(404).json({ 'erro': error })
            } else {
                res.status(200).json({ "mensagem": `Curso com id ${id} excluído com sucesso!` })
            }
        })
    }
}

export default new CursoController()