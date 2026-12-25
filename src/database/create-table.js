import { sql } from "./db.js"

await sql`DROP TABLE IF EXISTS videos`;

await sql`
    CREATE TABLE IF NOT EXISTS videos (
        id TEXT PRIMARY KEY,
        title TEXT,
        description TEXT,
        url TEXT,
        duration INTEGER 
    );
`