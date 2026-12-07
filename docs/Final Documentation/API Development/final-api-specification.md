# API Specification

**Project:** Mining Equipment Management System (MEMS)  
**Backend:** NestJS / Node.js / TypeScript  
**Database:** PostgreSQL  
**ORM:** Prisma  
**Architecture:** RESTful API  
**Authentication:** JSON Web Token (JWT)  
**Authorization:** Role-Based Access Control (RBAC)  
**API Testing Tool:** Postman

---

## 1. Overview

The Mining Equipment Management System (MEMS) provides a RESTful API for managing mining equipment, user accounts, equipment categories and models, mining sites, equipment assignments, maintenance activities, inspection records, and system activity logs.

The backend is developed using NestJS and TypeScript, with PostgreSQL as the relational database and Prisma ORM for database integration.

The API uses JSON for request and response data and supports standard HTTP methods such as GET, POST, PATCH, and DELETE. Protected endpoints require JWT authentication, while access to specific operations is controlled through role-based permissions.

This final specification documents the implemented backend modules, access permissions, API routes, validation, authentication, and error-handling behavior.

**Base URL:**

`http://localhost:3000/api`

**Authentication Header:**

`Authorization: Bearer <access_token>`

**Content-Type:**

`application/json`

The `:id` path parameter represents the identifier of the requested record.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| NestJS | Backend application framework |
| TypeScript | Programming language |
| RESTful API | Communication architecture |
| PostgreSQL | Relational database management system |
| Prisma ORM | Database access and integration |
| JWT | User authentication |
| RBAC | Role-based access control |
| Postman | API testing |

## 3. User Roles and Access

The system implements three user roles:

| Role | Description |
|---|---|
| Admin | Manages system users, roles, categories, mining sites, and authorized system operations. |
| Equipment Manager | Manages equipment information, equipment models, assignments, and maintenance schedules. |
| Maintenance Staff | Handles maintenance records and equipment inspection activities. |

The backend uses JWT authentication and authorization guards to restrict access to protected endpoints according to the user's assigned role.

**Access classifications:**

- **Public:** No authentication required.
- **All authenticated roles:** Admin, Equipment Manager, and Maintenance Staff.
- **Admin:** Only users with the Admin role.
- **Admin, Equipment Manager:** Users assigned to either role.
- **Admin, Maintenance Staff:** Users assigned to either role.

## 4. API Modules and Endpoints

The implemented backend contains 13 API modules.

### 4.1 Authentication

Authentication allows users to log in using their registered email and password. A successful login returns a JWT access token.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/login` | Authenticates a user and returns an access token. | Public |

### 4.2 Roles

The Roles module provides access to the available system roles.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/roles` | Retrieves all available roles. | Admin |
| GET | `/api/roles/:id` | Retrieves a specific role. | Admin |

### 4.3 Users

The Users module manages user accounts and their assigned roles.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/users` | Retrieves all user accounts. | Admin |
| GET | `/api/users/:id` | Retrieves a specific user account. | Admin |
| POST | `/api/users` | Creates a new user account. | Admin |
| PATCH | `/api/users/:id` | Updates user information or role. | Admin |
| DELETE | `/api/users/:id` | Deactivates a user account while preserving historical records. | Admin |

### 4.4 Equipment Categories

The Equipment Categories module manages the classification of mining equipment.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/equipment-categories` | Retrieves all equipment categories. | All authenticated roles |
| GET | `/api/equipment-categories/:id` | Retrieves a specific equipment category. | All authenticated roles |
| POST | `/api/equipment-categories` | Creates a new equipment category. | Admin |
| PATCH | `/api/equipment-categories/:id` | Updates equipment category information. | Admin |
| DELETE | `/api/equipment-categories/:id` | Deletes a category when no equipment models depend on it. | Admin |

### 4.5 Equipment Models

The Equipment Models module manages the models and manufacturers associated with equipment categories.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/equipment-models` | Retrieves all equipment models. | All authenticated roles |
| GET | `/api/equipment-models/:id` | Retrieves a specific equipment model. | All authenticated roles |
| POST | `/api/equipment-models` | Creates a new equipment model. | Admin, Equipment Manager |
| PATCH | `/api/equipment-models/:id` | Updates equipment model information. | Admin, Equipment Manager |
| DELETE | `/api/equipment-models/:id` | Deletes an equipment model when it is not referenced by equipment records. | Admin |

### 4.6 Mining Sites

The Mining Sites module manages mining site information and operational status.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/mining-sites` | Retrieves all mining sites. | All authenticated roles |
| GET | `/api/mining-sites/:id` | Retrieves a specific mining site. | All authenticated roles |
| POST | `/api/mining-sites` | Registers a new mining site. | Admin |
| PATCH | `/api/mining-sites/:id` | Updates mining site information or status. | Admin |
| DELETE | `/api/mining-sites/:id` | Deletes a mining site when no dependent records prevent deletion. | Admin |

### 4.7 Equipment

The Equipment module manages mining equipment information, inventory, and operational details.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/equipment` | Retrieves all equipment records. | All authenticated roles |
| GET | `/api/equipment/:id` | Retrieves a specific equipment record. | All authenticated roles |
| POST | `/api/equipment` | Registers new mining equipment. | Admin, Equipment Manager |
| PATCH | `/api/equipment/:id` | Updates equipment information and status. | Admin, Equipment Manager |
| DELETE | `/api/equipment/:id` | Deletes an equipment record when database constraints permit. | Admin |

### 4.8 Equipment Assignments

The Equipment Assignments module manages the assignment of equipment to mining sites and responsible users.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/equipment-assignments` | Retrieves equipment assignment records. | All authenticated roles |
| GET | `/api/equipment-assignments/:id` | Retrieves a specific equipment assignment. | All authenticated roles |
| POST | `/api/equipment-assignments` | Creates an equipment assignment. | Admin, Equipment Manager |
| PATCH | `/api/equipment-assignments/:id` | Updates assignment information or records an equipment return. | Admin, Equipment Manager |
| DELETE | `/api/equipment-assignments/:id` | Deletes an assignment when authorized and permitted by database constraints. | Admin |

### 4.9 Maintenance Types

The Maintenance Types module manages the types of maintenance activities available in the system.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/maintenance-types` | Retrieves all maintenance types. | All authenticated roles |
| GET | `/api/maintenance-types/:id` | Retrieves a specific maintenance type. | All authenticated roles |
| POST | `/api/maintenance-types` | Creates a new maintenance type. | Admin |
| PATCH | `/api/maintenance-types/:id` | Updates maintenance type information. | Admin |
| DELETE | `/api/maintenance-types/:id` | Deletes a maintenance type when database constraints permit. | Admin |

### 4.10 Maintenance Schedules

The Maintenance Schedules module manages planned maintenance activities for equipment.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/maintenance-schedules` | Retrieves planned maintenance schedules. | All authenticated roles |
| GET | `/api/maintenance-schedules/:id` | Retrieves a specific maintenance schedule. | All authenticated roles |
| POST | `/api/maintenance-schedules` | Creates a maintenance schedule. | Admin, Equipment Manager |
| PATCH | `/api/maintenance-schedules/:id` | Updates schedule information or status. | Admin, Equipment Manager |
| DELETE | `/api/maintenance-schedules/:id` | Deletes a maintenance schedule when database constraints permit. | Admin, Equipment Manager |

### 4.11 Maintenance Records

The Maintenance Records module stores information about maintenance activities performed on mining equipment.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/maintenance-records` | Retrieves equipment maintenance records. | All authenticated roles |
| GET | `/api/maintenance-records/:id` | Retrieves a specific maintenance record. | All authenticated roles |
| POST | `/api/maintenance-records` | Records maintenance performed on equipment. | Admin, Maintenance Staff |
| PATCH | `/api/maintenance-records/:id` | Updates maintenance details, cost, or status. | Admin, Maintenance Staff |
| DELETE | `/api/maintenance-records/:id` | Deletes a maintenance record when authorized and permitted by database constraints. | Admin |

### 4.12 Inspection Records

The Inspection Records module stores equipment inspection findings and results.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/inspection-records` | Retrieves equipment inspection records. | All authenticated roles |
| GET | `/api/inspection-records/:id` | Retrieves a specific inspection record. | All authenticated roles |
| POST | `/api/inspection-records` | Records equipment inspection findings. | Admin, Maintenance Staff |
| PATCH | `/api/inspection-records/:id` | Updates inspection information. | Admin, Maintenance Staff |
| DELETE | `/api/inspection-records/:id` | Deletes an inspection record when authorized and permitted by database constraints. | Admin |

### 4.13 Activity Logs

The Activity Logs module records important actions performed within the system for auditing and monitoring purposes.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/activity-logs` | Retrieves activity logs. | Admin |
| GET | `/api/activity-logs/:id` | Retrieves a specific activity log. | Admin |

Activity logs are generated internally when supported system operations occur. The API does not provide direct POST, PATCH, or DELETE endpoints for activity logs.

## 5. Authentication and Authorization

The system uses JSON Web Token (JWT) authentication and Role-Based Access Control (RBAC).

### 5.1 Login Process

1. The user submits their email and password to `POST /api/auth/login`.
2. The backend searches for the registered user account.
3. The submitted password is compared with the stored hashed password.
4. The system checks whether the account is active.
5. If the credentials are valid and the account is active, the backend generates a JWT access token.
6. The login response includes the access token and public user information.

### 5.2 Using the Access Token

Protected endpoints require the access token in the Authorization header.

```http
Authorization: Bearer <access_token>
```

### 5.3 Authorization Process

1. The JWT authentication guard verifies the access token.
2. The backend identifies the authenticated user.
3. The roles guard checks the user's assigned role.
4. The request proceeds only if the user has the required permission.

Users without valid authentication receive a `401 Unauthorized` response. Authenticated users without the required permissions receive a `403 Forbidden` response.

## 6. Request Validation and Data Integrity

The backend uses DTOs (Data Transfer Objects), class-validator decorators, and database constraints to validate incoming requests and protect data integrity.

The global validation pipe enables request validation, removes properties that are not allowed by the DTO, and transforms incoming values when applicable.

The following rules are implemented in the backend and database:

- Required fields must be provided.
- Input values must follow the expected data types.
- Email addresses must follow a valid email format.
- User passwords must satisfy the configured minimum length.
- Foreign-key references must point to existing records.
- Duplicate values and unique combinations are rejected.
- Equipment models must have a valid category.
- Equipment must reference valid equipment models and mining sites.
- Maintenance records must reference valid equipment and maintenance types.
- Inspection records must reference valid equipment.
- Maintenance cost must not be negative and follows the configured decimal precision.
- Schedule and inspection status values must belong to their allowed options.
- Equipment assignments must follow the system's assignment and return rules.
- Records with dependent references cannot be deleted when database constraints prevent deletion.
- User accounts are deactivated instead of permanently removed when historical records must be preserved.

The backend also handles database errors and returns appropriate HTTP exceptions for supported validation and conflict cases.

## 7. API Response and Error Handling

The API uses HTTP status codes to communicate the result of requests.

| Status Code | Description |
|---|---|
| 200 OK | The request was processed successfully. |
| 201 Created | A new record was successfully created. |
| 400 Bad Request | The request contains invalid data or fails validation. |
| 401 Unauthorized | Authentication is missing or invalid. |
| 403 Forbidden | The authenticated user does not have the required permission. |
| 404 Not Found | The requested record does not exist. |
| 409 Conflict | The request conflicts with existing data or database constraints. |
| 500 Internal Server Error | An unexpected server error occurred. |

### 7.1 Sample Error Responses

**Unauthorized (401)**

```json
{
  "message": "Unauthorized",
  "statusCode": 401
}
```

**Forbidden (403)**

```json
{
  "message": "Forbidden",
  "error": "Forbidden",
  "statusCode": 403
}
```

**Not Found (404)**

```json
{
  "message": "Equipment not found.",
  "error": "Not Found",
  "statusCode": 404
}
```

**Conflict (409)**

```json
{
  "message": "Equipment model already exists.",
  "error": "Conflict",
  "statusCode": 409
}
```

The exact response message depends on the endpoint and the type of error encountered.

## 8. API Testing Using Postman

Postman is used to verify the implemented API endpoints and their expected behavior.

The testing process includes:

- User login and JWT token generation.
- Access to protected endpoints using valid tokens.
- Authentication checks using missing or invalid tokens.
- Role-based access verification for Admin, Equipment Manager, and Maintenance Staff.
- Retrieval of all records and individual records.
- Creation of new records.
- Updating existing records.
- Deletion of records when permitted.
- Validation of required fields and invalid input values.
- Verification of duplicate data and database conflicts.
- Verification of responses when requested records do not exist.
- Verification of automatic activity logging.

### 8.1 Verified API Testing Results

The following behaviors were verified during Postman testing:

| Test Area | Verified Behavior |
|---|---|
| Authentication | Valid login generates an access token. |
| JWT Authentication | Protected endpoints accept a valid token and reject missing or invalid tokens. |
| Role Authorization | Users without the required role receive a forbidden response. |
| Data Retrieval | GET endpoints return existing records and related information where configured. |
| Record Creation | Valid POST requests create records. |
| Record Updating | Valid PATCH requests update existing records. |
| Record Deletion | DELETE requests follow role permissions and database constraints. |
| Input Validation | Invalid or missing required values are rejected. |
| Duplicate Data | Duplicate values and combinations return conflict responses where configured. |
| Missing Records | Requests for nonexistent records return not-found responses. |
| Activity Logging | Supported create, update, and delete operations generate activity log entries. |

The API tests also verified the behavior of the backend after updating the JWT secret and restarting the NestJS application. A newly generated Admin token successfully accessed the protected Roles endpoint.

## 9. Backend Implementation and Integration

The backend is organized into separate NestJS modules to keep the system manageable and maintainable.

Each module contains the components needed for its assigned operations, such as controllers, services, and DTOs where applicable.

- **Controllers** define API routes and receive HTTP requests.
- **Services** handle application logic and database operations.
- **DTOs** define and validate incoming request data.
- **Authentication guards** verify JWT access tokens.
- **Authorization guards** restrict operations according to user roles.
- **Prisma Service** provides database access through Prisma ORM.
- **PostgreSQL** stores the system's records and enforces relational constraints.

Prisma is integrated with PostgreSQL using the configured Prisma PostgreSQL adapter. Database schema changes are managed through Prisma migrations.

The backend was also checked through compilation and automated tests. The NestJS build completed successfully, and the existing end-to-end tests passed during development.

## 10. Conclusion

The MEMS backend provides API functionality for managing the system's users, equipment, mining sites, assignments, maintenance activities, inspections, and activity logs.

JWT authentication and RBAC help protect system resources, while DTO validation and PostgreSQL constraints maintain data integrity.

The implemented API endpoints were verified through Postman testing, and the backend was successfully built and started during development.

This API specification serves as the technical reference for the implemented MEMS backend and its tested API behavior.