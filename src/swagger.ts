import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SQLite Posts API',
      version: '1.0.0',
      description: 'A REST API for managing posts using SQLite, Node.js, and TypeScript',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
    ],
    components: {
      schemas: {
        Post: {
          type: 'object',
          required: ['title', 'description'],
          properties: {
            id: {
              type: 'integer',
              description: 'Auto-generated post ID',
              example: 1,
            },
            title: {
              type: 'string',
              description: 'Post title',
              example: 'My First Post',
            },
            description: {
              type: 'string',
              description: 'Post description',
              example: 'This is the content of my first post',
            },
          },
        },
        PostInput: {
          type: 'object',
          required: ['title', 'description'],
          properties: {
            title: {
              type: 'string',
              description: 'Post title',
              example: 'My First Post',
            },
            description: {
              type: 'string',
              description: 'Post description',
              example: 'This is the content of my first post',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export { swaggerUi, swaggerSpec };
