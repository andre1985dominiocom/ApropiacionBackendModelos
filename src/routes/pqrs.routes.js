import express from 'express';
import { getAllPQRS as getAllPQRSController, 
        getPQRSById as getPQRSByIdController, 
        createPQRS as createPQRSController,
        updatePQRS as updatePQRSController,
        deletePQRS as deletePQRSController } from '../controllers/pqrs.controller.js';

const router = express.Router();

// Ruta para obtener todas las PQRS
router.get('/', getAllPQRSController);

router.get('/', getPQRSByIdController);

router.post('/', createPQRSController);

router.put('/:id', updatePQRSController);

router.delete('/:id', deletePQRSController);

export default router;