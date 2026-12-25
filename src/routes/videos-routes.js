import { DatabasePostgresql } from "../database/database-postgresql.js"

const database = new DatabasePostgresql()

export async function videosRoutes(fastify, options) {
    fastify.post('/videos', async (request, reply) => {
        const { title, description, duration } = request.body
        await database.create({
            title,
            description,
            duration
        })
        return reply.status(201).send()
    })

    fastify.get('/videos', async (request, reply) => {
        const search = request.query.search ?? null
        const videos = await database.getAll(search)
        return reply.send(videos)
    })

    fastify.put('/videos/:id', async (request, reply) => {
        const { id } = request.params
        const { title, description, duration } = request.body
        await database.update(id, { title, description, duration })
        return reply.status(204).send()
    })

    fastify.delete('/videos/:id', async (request, reply) => {
        const { id } = request.params
        await database.delete(id)
        return reply.status(204).send()
    })
}