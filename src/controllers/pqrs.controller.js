import * as pqrsModel from '../modelo/pqrs.model.js'

// Controlador para obtener todas las PQRS
export function getAllPQRS(req, res) {
    const pqrs = pqrsModel.getAllPQRS()
    res.json(pqrs)
}

// Controlador para obtener una PQRS por ID
export function getPQRSById(req, res) {
    const id = parseInt(req.params.id)
    const pqrs = pqrsModel.getPQRSById(id)
    if (pqrs) {
        res.json(pqrs)
    } else {
        res.status(404).json({ message: 'PQRS no encontrada' })
    }
}

// Controlador para crear una nueva PQRS
export function createPQRS(req, res) {
    const { tipo, descripcion } = req.body
    if (!tipo || !descripcion) {
        return res.status(400).json({ message: 'Tipo y descripción son requeridos' })
    }
    const newPQRS = pqrsModel.createPQRS(tipo, descripcion)
    res.status(201).json(newPQRS)
}

// Controlador para actualizar el estado de una PQRS
export function updatePQRS(req, res) {
    const id = parseInt(req.params.id)
    const { estado } = req.body
    const updatedPQRS = pqrsModel.updatePQRS(id, estado)
    if (updatedPQRS) {
        res.json(updatedPQRS)
    } else {
        res.status(404).json({ message: 'PQRS no encontrada' })
    }
}

// Controlador para eliminar una PQRS
export function deletePQRS(req, res) {
    const id = parseInt(req.params.id)
    const deletedPQRS = pqrsModel.deletePQRS(id)
    if (deletedPQRS) {
        res.json(deletedPQRS)
    } else {
        res.status(404).json({ message: 'PQRS no encontrada' })
    }
}