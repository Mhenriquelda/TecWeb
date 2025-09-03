class CursoRepository {
    constructor(model) {
        this.model = model;
    }

    async findAll() {
        return await this.model.findAll();
    }

    async findById(id) {
        return await this.model.findByPk(id);
    }

    async create(data) {
        return await this.model.create(data);
    }

    async update(id, data) {
        const curso = await this.model.findByPk(id);
        if (!curso) return null;
        return await curso.update(data);
    }

    async delete(id) {
        const curso = await this.model.findByPk(id);
        if (!curso) return null;
        await curso.destroy();
        return true;
    }
}

module.exports = CursoRepository;