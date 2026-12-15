import express from 'express'
import { DataTypes, Sequelize } from 'sequelize'

const sequelize = new Sequelize(
    'biblioteca',
    'root',
    'alunolab',
    { host: 'localhost', dialect: 'mysql' }
)

const Livro = sequelize.define('Livro', {
    titulo: DataTypes.STRING,
    autor: DataTypes.STRING,
    anoPublicacao: DataTypes.INTEGER
}, { tableName: 'livros' })

const app = express()

app.use(express.json())

app.post('/livros', async (req, res) => {
    const livro = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        anoPublicacao: req.body.anoPublicacao
    }

    try {
        const livroCadastrado = await Livro.create(livro)

        return res.status(201).json(livroCadastrado)
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao cadastrar livro.' })
    }
})

app.get('/livros', async (req, res) => {
    try {
        const livros = await Livro.findAll()

        return res.status(200).json(livros)
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao listar livros' })
    }
})

app.get('/livros/:id', async (req, res) => {
    const id = Number(req.params.id)

    try {
        const livro = await Livro.findByPk(id)

        if (!livro) {
            return res.status(404).json({ mensagem: 'Livro não encontrado' })
        }

        return res.status(200).json(livro)
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao buscar livro' })
    }
})

app.put('/livros/:id', async (req, res) => {
    const id = Number(req.params.id)

    const livro = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        anoPublicacao: req.body.anoPublicacao
    }

    try {
        const livroEncontrado = await Livro.findByPk(id)

        if (!livroEncontrado) {
            return res.status(404).json({ mensagem: 'Livro não encontrado' })
        }

        await livroEncontrado.update(livro)

        return res.status(201).json(livroEncontrado)
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao atualizar livro' })
    }
})

app.delete('/livros/:id', async (req, res) => {
    const id = Number(req.params.id)

    try {
        const livroEncontrado = await Livro.findByPk(id)

        if (!livroEncontrado) {
            return res.status(404).json({ mensagem: 'Livro não encontrado' })
        }

        await livroEncontrado.destroy({
            where: {
                id: id
            }
        })

        return res.status(204).end()

    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao deletar livro' })
    }
})


async function iniciar() {
    try {
        await sequelize.sync()

        app.listen(3000, () => {
            console.log("Servidor rodando em http://localhost:3000")
        })

    } catch (erro) {
        console.error('Falha a iniciar a API', erro.message)
    }
}

iniciar()
