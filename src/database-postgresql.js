import { randomUUID } from "node:crypto"
import { sql } from "./db.js"

export class DatabasePostgresql {

    async create(video) {
        const id = randomUUID()

        const { title, description, duration } = video

        await sql`
            INSERT INTO videos (id, title, description, duration) 
            VALUES (${id}, ${title},${description}, ${duration});
        `
    }

    async getAll(search) {
        const sqlWithFilter = await sql`SELECT * FROM videos WHERE title ilike ${'%' + search + '%'}`
        const sqlNoFilter = await sql`SELECT * FROM videos`

        let videos = search ? sqlWithFilter : sqlNoFilter

        return videos
    }

    async update(id, video) {
        const { title, description, duration } = video
        await sql`UPDATE videos SET title=${title}, description=${description}, duration=${duration} 
            WHERE id = ${id}
        `
    }

    async delete(id) {
        await sql`DELETE FROM videos WHERE id=${id}`
    }

}