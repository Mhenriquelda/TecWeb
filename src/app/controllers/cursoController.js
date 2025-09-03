import conexao from '../database/conexao.js'

class CursoController {
    // Listar todos os cursos
    async index(req, res) {
        try {
            const [result] = await conexao.query("SELECT * FROM curso;")
            res.status(200).json(result)
        } catch (error) {
            console.log(error)
            res.status(500).json({ 'erro': error })
        }
    }

    // Listar curso por ID
    async show(req, res) {
        const { id } = req.params
        try {
            const [result] = await conexao.query("SELECT * FROM curso WHERE id = ?", [id])
            if (result.length > 0) {
                res.status(200).json(result[0])
            } else {
                res.status(404).json({ "mensagem": "Curso não encontrado" })
            }
        } catch (error) {
            res.status(500).json({ 'erro': error })
        }
    }

    // Criar novo curso
    async store(req, res) {
        const { id, disciplina } = req.body
        try {
            await conexao.query("INSERT INTO curso (id, disciplina) VALUES (?, ?)", [id, disciplina])
            res.status(201).json({ "mensagem": "Curso cadastrado com sucesso!", id, disciplina })
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                res.status(409).json({ "mensagem": "Já existe um curso com esse ID" })
            } else {
                res.status(400).json({ 'erro': error })
            }
        }
    }

    // Atualizar curso existente
    async update(req, res) {
        const { id } = req.params
        const { disciplina } = req.body
        try {
            const [result] = await conexao.query("UPDATE curso SET disciplina = ? WHERE id = ?", [disciplina, id])
            if (result.affectedRows > 0) {
                res.status(200).json({ "mensagem": "Curso atualizado com sucesso", id, disciplina })
            } else {
                res.status(404).json({ "mensagem": "Curso não encontrado" })
            }
        } catch (error) {
            res.status(400).json({ 'erro': error })
        }
    }

    // Excluir curso
    async delete(req, res) {
        const { id } = req.params
        try {
            const [result] = await conexao.query("DELETE FROM curso WHERE id = ?", [id])
            if (result.affectedRows > 0) {
                res.status(200).json({ "mensagem": `Curso com id ${id} deletado com sucesso` })
            } else {
                res.status(404).json({ "mensagem": "Curso não encontrado" })
            }
        } catch (error) {
            res.status(500).json({ 'erro': error })
        }
    }
}

export default new CursoController();