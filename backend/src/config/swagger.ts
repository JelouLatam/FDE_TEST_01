import swaggerJsdoc from 'swagger-jsdoc';

// Metadata about the API
const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Client Portal API',
            version: '1.0.0',
            description: 'API documentation for the Forward Deployed Software Engineer assessment client portal.',
        },
        servers: [
            {
                url: '/api',
                description: 'Development Server',
            },
        ],
        components: {
            // Define the JWT Security Scheme
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'JWT authorization header using the Bearer scheme.',
                },
            },
            // Define common schemas (optional, but good practice)
            schemas: {
                Error: {
                    type: 'object',
                    properties: {
                        message: { type: 'string' },
                    },
                },
                UserLogin: {
                    type: 'object',
                    properties: {
                        email: { type: 'string' },
                        password: { type: 'string' },
                    },
                    required: ['email', 'password'],
                },
            },
        },
    },
    // Files to scan for documentation comments
    apis: ['./src/routes/*.ts', './src/controllers/*.ts', './src/models/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;