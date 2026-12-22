# Node do Zero — API de Vídeos

https://node-video-api-773s.onrender.com

API REST simples para cadastrar, listar, atualizar e remover vídeos, construída com **Node.js**, **Fastify** e **PostgreSQL** (via [Neon](https://neon.tech)).

## Tecnologias

- [Node.js](https://nodejs.org) (ES Modules, `--watch` e `--env-file` nativos — requer Node 20.6+; o projeto usa a versão definida em `.node-version`)
- [Fastify](https://fastify.dev) — framework HTTP
- [@neondatabase/serverless](https://github.com/neondatabase/serverless) — driver PostgreSQL serverless

## Estrutura do projeto

```
.
├── src/
│   ├── server.js               # Inicializa o Fastify e registra as rotas
│   ├── routes/
│   │   └── videos-routes.js    # Rotas de vídeos (plugin Fastify)
│   ├── db.js                   # Conexão com o banco (Neon) via DATABASE_URL
│   ├── database-postgresql.js  # Camada de acesso a dados com PostgreSQL
│   ├── database-memory.js      # Alternativa em memória (sem banco), útil para testes
│   └── create-table.js         # Script que (re)cria a tabela `videos`
├── routes.http                 # Exemplos de requisições (extensão REST Client)
└── .node-version               # Versão do Node usada no projeto (24.19.0)
```

## Pré-requisitos

- Node.js 20.6 ou superior
- Um banco PostgreSQL (por exemplo, um projeto gratuito no Neon)

## Configuração

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie um arquivo `.env` na raiz do projeto:

   ```env
   DATABASE_URL=postgresql://usuario:senha@host/banco?sslmode=require
   PORT=3333
   ```

3. Crie a tabela `videos`:

   ```bash
   npm run create-table
   ```

   > ⚠️ Esse script executa `DROP TABLE IF EXISTS videos` antes de criar a tabela, então **apaga todos os dados existentes**.

4. Inicie o servidor em modo de desenvolvimento:

   ```bash
   npm run dev
   ```

   A API ficará disponível em `http://localhost:3333`.

   Para rodar sem o modo watch, use `npm start` (nesse caso, as variáveis de ambiente precisam estar definidas no ambiente, pois o `.env` não é carregado).

## Scripts

| Script                 | Comando                                              |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | `node --env-file=.env --watch src/server.js`         |
| `npm start`            | `node src/server.js`                                 |
| `npm run create-table` | `node --env-file=.env src/create-table.js`           |

## Modelo de dados

| Campo         | Tipo      | Descrição                     |
| ------------- | --------- | ----------------------------- |
| `id`          | `TEXT`    | UUID gerado automaticamente   |
| `title`       | `TEXT`    | Título do vídeo               |
| `description` | `TEXT`    | Descrição do vídeo            |
| `duration`    | `INTEGER` | Duração (em segundos)         |

## Rotas

As rotas ficam em [src/routes/videos-routes.js](src/routes/videos-routes.js), um plugin Fastify registrado em [src/server.js](src/server.js) com `server.register(videosRoutes)`.

| Método   | Rota           | Descrição                                   | Resposta         |
| -------- | -------------- | ------------------------------------------- | ---------------- |
| `POST`   | `/videos`      | Cria um vídeo                               | `201 Created`    |
| `GET`    | `/videos`      | Lista vídeos (filtro opcional `?search=`)   | `200 OK` + JSON  |
| `PUT`    | `/videos/:id`  | Atualiza um vídeo                           | `204 No Content` |
| `DELETE` | `/videos/:id`  | Remove um vídeo                             | `204 No Content` |

### Exemplos

**Criar vídeo**

```bash
curl -X POST http://localhost:3333/videos \
  -H "Content-Type: application/json" \
  -d '{"title": "Vídeo de Node", "description": "Descrição do vídeo", "duration": 180}'
```

**Listar vídeos** (a busca por título não diferencia maiúsculas de minúsculas)

```bash
curl "http://localhost:3333/videos?search=node"
```

**Atualizar vídeo**

```bash
curl -X PUT http://localhost:3333/videos/<id> \
  -H "Content-Type: application/json" \
  -d '{"title": "Título atualizado", "description": "Nova descrição", "duration": 200}'
```

**Remover vídeo**

```bash
curl -X DELETE http://localhost:3333/videos/<id>
```

Se você usa o VS Code, também pode testar as rotas pelo arquivo [routes.http](routes.http) com a extensão **REST Client**.

## Banco em memória

O arquivo [src/database-memory.js](src/database-memory.js) implementa a mesma interface de `DatabasePostgresql`, armazenando os dados em um `Map`. Para usá-lo sem banco de dados, troque a importação em [src/routes/videos-routes.js](src/routes/videos-routes.js):

```js
import { DatabaseMemory } from '../database-memory.js'

const database = new DatabaseMemory()
```

> Diferente da versão PostgreSQL, a busca por título no banco em memória **diferencia** maiúsculas de minúsculas.
>
> Os dados em memória são perdidos sempre que o servidor reinicia.

## Deploy

O projeto foi preparado para deploy no [Render](https://render.com). A porta é lida da variável `PORT` (padrão `3333`). Configure no serviço:

- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Variável de ambiente:** `DATABASE_URL`

## Licença

ISC
