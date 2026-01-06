import express, { Express } from 'express';
import cors from 'cors';
import postRoutes from './routes';
import { swaggerUi, swaggerSpec } from './swagger';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173'
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api', postRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'SQLite API Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
  console.log(`Swagger documentation available at http://localhost:${PORT}/api-docs`);
});
