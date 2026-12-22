import { randomUUID } from 'node:crypto'

export class DatabaseMemory {
    #videos = new Map();

    create(video) {
        const videoId = randomUUID()
        this.#videos.set(videoId, video)
    }

    getAll(search) {
        let videos = Array.from(this.#videos.entries())
            .map(([ id, data ]) => ({ id, ...data }))

        if(search) {
            videos = videos.filter(video => video.title.includes(search))
        }

        return videos
    }

    update(id, video) {
        this.#videos.set(id, video)
    }

    delete(id) {
        this.#videos.delete(id)
    }
}