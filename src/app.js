import express from 'express';
import pqrsRoutes from './routes/pqrs.routes.js';

const app = express();
const port = 3001;

// Middleware para parsear JSON
app.use(express.json());

// Rutas para PQRS
app.use('/api/pqrs', pqrsRoutes);

// Puerto de escucha
app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});