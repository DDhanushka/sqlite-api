# SQLite API

A REST API built with Node.js, TypeScript, and SQLite for managing posts.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run in development mode:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
npm start
```

## API Endpoints

Base URL: `http://localhost:3000/api`

### Create a Post
- **POST** `/posts`
- Body:
```json
{
  "title": "Post Title",
  "description": "Post description"
}
```

### Get All Posts
- **GET** `/posts`

### Get Single Post
- **GET** `/posts/:id`

### Update a Post
- **PUT** `/posts/:id`
- Body:
```json
{
  "title": "Updated Title",
  "description": "Updated description"
}
```

### Delete a Post
- **DELETE** `/posts/:id`

## Database

SQLite database file: `posts.db` (auto-created on first run)

## Technologies

- Node.js
- TypeScript
- Express
- SQLite3
