# StackTales API - Swagger Documentation

## Overview

This project includes comprehensive Swagger/OpenAPI 3.0 documentation for the StackTales API. The documentation is automatically generated from JSDoc comments in the code and provides an interactive interface for testing and exploring the API.

## Features

- **Interactive API Documentation**: Browse and test API endpoints directly from the browser
- **OpenAPI 3.0 Specification**: Modern, standards-compliant API documentation
- **Auto-generated from Code**: Documentation is generated from JSDoc comments, ensuring accuracy
- **Request/Response Examples**: Pre-filled examples for easy testing
- **Authentication Support**: Bearer token authentication documentation
- **Comprehensive Schemas**: Detailed data models and validation rules

## Accessing the Documentation

### Development Environment
- **Swagger UI**: http://localhost:3000/api-docs
- **OpenAPI JSON**: http://localhost:3000/api-docs.json

### Production Environment
- **Swagger UI**: https://your-domain.com/api-docs
- **OpenAPI JSON**: https://your-domain.com/api-docs.json

## API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login

### User Management
- `GET /api/users` - Get all users (paginated)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Data Models

### User Schema
```typescript
{
  _id: string;           // Unique identifier
  email: string;         // Email address (unique)
  username: string;      // Username (unique, 3-30 chars)
  password: string;      // Password (min 6 chars)
  firstName?: string;    // First name (max 50 chars)
  lastName?: string;     // Last name (max 50 chars)
  isActive: boolean;     // Account status
  lastLogin?: Date;      // Last login timestamp
  createdAt: Date;       // Creation timestamp
  updatedAt: Date;       // Last update timestamp
}
```

### Request/Response Examples

#### User Registration
```json
POST /api/users/register
{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### User Login
```json
POST /api/users/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

## Adding New Endpoints

To document new API endpoints, add JSDoc comments above your route definitions:

```typescript
/**
 * @swagger
 * /api/resource:
 *   get:
 *     summary: Get all resources
 *     tags: [Resource]
 *     description: Retrieve a list of resources
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ResourceResponse'
 */
```

## Adding New Schemas

Define new data models in the Swagger configuration:

```typescript
// In src/config/swagger.ts
components: {
  schemas: {
    NewResource: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Resource name'
        }
      }
    }
  }
}
```

## Customization

### Styling
Customize the Swagger UI appearance in `src/config/swagger.ts`:

```typescript
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'StackTales API Documentation'
}));
```

### Security
The API uses Bearer token authentication. Configure security schemes in the Swagger config:

```typescript
securitySchemes: {
  BearerAuth: {
    type: 'http',
    scheme: 'bearer',
    bearerFormat: 'JWT'
  }
}
```

## Best Practices

1. **Keep Documentation Updated**: Update JSDoc comments when changing endpoints
2. **Use Descriptive Summaries**: Clear, concise endpoint descriptions
3. **Include Examples**: Provide realistic request/response examples
4. **Document All Parameters**: Include validation rules and constraints
5. **Group Related Endpoints**: Use tags to organize endpoints logically
6. **Security Documentation**: Document authentication requirements clearly

## Troubleshooting

### Documentation Not Loading
- Ensure all dependencies are installed: `npm install`
- Check that the server is running
- Verify the `/api-docs` route is accessible

### JSDoc Comments Not Working
- Ensure proper JSDoc syntax
- Check that file paths in Swagger config match your project structure
- Restart the development server after changes

### Build Issues
- Run `npm run build` to compile TypeScript
- Check for syntax errors in JSDoc comments
- Verify import/export statements

## Dependencies

The Swagger documentation uses these packages:
- `swagger-jsdoc`: Generates OpenAPI spec from JSDoc comments
- `swagger-ui-express`: Serves the Swagger UI interface

## Development Workflow

1. **Add New Endpoint**: Create route and controller method
2. **Document Endpoint**: Add JSDoc comments above the route
3. **Define Schemas**: Add data models to Swagger config if needed
4. **Test Documentation**: Start server and visit `/api-docs`
5. **Update Examples**: Ensure request/response examples are accurate

## Contributing

When contributing to the API:
1. Follow the existing JSDoc comment patterns
2. Include comprehensive endpoint documentation
3. Add appropriate tags for organization
4. Test the generated documentation
5. Update this README if adding new features

## Support

For issues with the Swagger documentation:
1. Check the browser console for errors
2. Verify JSDoc syntax
3. Ensure all dependencies are up to date
4. Check the server logs for configuration errors

---

**Note**: This documentation is automatically generated from the source code. To modify the API documentation, update the JSDoc comments in the relevant route and controller files.
