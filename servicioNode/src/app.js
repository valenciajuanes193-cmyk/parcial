const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const estudiantesRoutes = require('./routes/estudiantesRoutes');

const app = express();

app.use(cors());
app.use(express.json());


const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Control de Estudiantes',
            version: '1.0.0',
            description: 'CRUD completo de estudiantes',
        },
        servers: [
            {
                url: 'http://localhost:3000',
            },
        ],
        paths: {
            '/api/estudiantes': {
                get: {
                    summary: 'Obtener todos los estudiantes (Leer)',
                    tags: ['Estudiantes'],
                    responses: {
                        200: { description: 'Lista obtenida con éxito' }
                    }
                },
                post: {
                    summary: 'Registrar un nuevo estudiante (Crear)',
                    tags: ['Estudiantes'],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        nombre: { type: 'string' },
                                        edad: { type: 'integer' },
                                        matricula: { type: 'string' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Estudiante creado' }
                    }
                }
            },
            '/api/estudiantes/{id}': {
                put: {
                    summary: 'Actualizar un estudiante por ID (Editar)',
                    tags: ['Estudiantes'],
                    parameters: [
                        {
                            name: 'id',
                            in: 'path',
                            required: true,
                            schema: { type: 'integer' }
                        }
                    ],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        nombre: { type: 'string' },
                                        edad: { type: 'integer' },
                                        matricula: { type: 'string' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Estudiante actualizado' }
                    }
                },
                delete: {
                    summary: 'Eliminar un estudiante por ID (Eliminar)',
                    tags: ['Estudiantes'],
                    parameters: [
                        {
                            name: 'id',
                            in: 'path',
                            required: true,
                            schema: { type: 'integer' }
                        }
                    ],
                    responses: {
                        200: { description: 'Estudiante eliminado' }
                    }
                }
            }
        }
    },
    apis: [], 
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));


app.use('/api/estudiantes', estudiantesRoutes);

module.exports = app;