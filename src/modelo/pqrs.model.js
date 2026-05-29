// Simulación de datos para PQRS (Peticiones, Quejas, Reclamos y Sugerencias)
const pqrs = [
    { id: 1, tipo: 'Petición', descripcion: 'Solicitud de información sobre un producto', estado: 'En proceso' },
    { id: 2, tipo: 'Queja', descripcion: 'Producto recibido con daño', estado: 'Resuelto' },
    { id: 3, tipo: 'Reclamo', descripcion: 'Cobro incorrecto en la factura', estado: 'En proceso' },
    { id: 4, tipo: 'Sugerencia', descripcion: 'Mejorar el proceso de atención al cliente', estado: 'Pendiente' }
]

// Función para obtener todas las PQRS
export function getAllPQRS() {
    return pqrs
}

// Función para obtener una PQRS por ID
export function getPQRSById(id) {
    return pqrs.find(pqrs => pqrs.id === id)
}

// Función para crear una nueva PQRS
export function createPQRS(tipo, descripcion) {
    const newPQRS = {
        id: pqrs.length + 1,
        tipo,
        descripcion,
        estado: 'Pendiente'
    }
    pqrs.push(newPQRS)
    return newPQRS
}

export function updatePQRS(id, estado) {
    const pqrsToUpdate = pqrs.find(pqrs => pqrs.id === id)
    if (pqrsToUpdate) {
        pqrsToUpdate.estado = estado
    }
    return pqrsToUpdate
}

export function deletePQRS(id) {
    const index = pqrs.findIndex(pqrs => pqrs.id === id) 
    if (index !== -1) {
        return pqrs.splice(index, 1)[0]
    }
}

export default {
    getAllPQRS,
    getPQRSById,
    createPQRS,
    updatePQRS,
    deletePQRS
}