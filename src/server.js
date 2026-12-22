import { fastify } from 'fastify'
import { videosRoutes } from "./routes/videos-routes.js"

const server = fastify()

server.register(videosRoutes)

server.listen({
  host: '0.0.0.0',
  port: Number(process.env.PORT) || 3333,
})