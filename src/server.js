import { fastify } from 'fastify'
import { DatabasePostgresql } from './database-postgresql.js'

const server = fastify()

const database = new DatabasePostgresql()

server.post('/videos', async (request, reply) => {
    const { title, description, duration } = request.body
    await database.create({
        title,
        description,
        duration
    })
    return reply.status(201).send()
})

server.get('/videos', async (request, reply) => {
    const search = request.query.search ?? null
    const videos = await database.getAll(search)
    return reply.send(videos)
})

server.put('/videos/:id', async (request, reply) => {
    const { id } = request.params
    const { title, description, duration } = request.body
    await database.update(id, { title, description, duration })
    return reply.status(204).send()
})

server.delete('/videos/:id', async (request, reply) => {
    const { id } = request.params
    await database.delete(id)
    return reply.status(204).send()
})

server.listen({
  host: '0.0.0.0',
  port: Number(process.env.PORT) || 3333,
})