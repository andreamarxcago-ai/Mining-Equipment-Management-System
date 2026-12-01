# Mining Equipment Management System (MEMS)

## Data Dictionary

**Notation:** PK = primary key, FK = foreign key, UQ = unique. Identifier columns use `INTEGER GENERATED ALWAYS AS IDENTITY`. Timestamp fields intended to be automatically populated use `DEFAULT CURRENT_TIMESTAMP`.

### 1. users

**Purpose:** Stores system user accounts, password hashes, and account status.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| user_id | INTEGER | PK | Unique identifier for each user |
| full_name | VARCHAR(120) | | Full name of the user |
| email | VARCHAR(150) | UQ | Email address used for login |
| password_hash | VARCHAR(250) | | Hashed password; never store plain-text passwords |
| is_active | BOOLEAN | | Whether the user account is active |
| created_at | TIMESTAMP | | Date and time the account was created |
| updated_at | TIMESTAMP | | Date and time the account was last updated |
| role_id | INTEGER | FK | References `roles.role_id`; role assigned to the user |

**Constraints/notes:** Email should be unique. `role_id` is a foreign key (the ERD uses a role reference rather than storing the role name directly in `users`). The project identifies Admin, Maintenance Staff, and Equipment Manager as the planned roles. `updated_at` should be updated by the application or a database trigger whenever the user record changes.

### 2. roles

**Purpose:** Stores available system roles and their descriptions.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| role_id | INTEGER | PK | Unique identifier for each role |
| role_name | VARCHAR(100) | UQ | Name of the system role |
| description | TEXT | | Description of the role and its permissions |
| created_at | TIMESTAMP | | Date and time the role was created |

**Constraints/notes:** Role names should be unique. Planned role names include Admin, Maintenance Staff, and Equipment Manager.

### 3. equipment_categories

**Purpose:** Classifies mining equipment into groups, such as excavators, bulldozers, dump trucks, and drilling machines.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| category_id | INTEGER | PK | Unique identifier for each category |
| category_name | VARCHAR(100) | UQ | Name of the equipment category |
| description | TEXT | | Explanation or details of the category |
| created_at | TIMESTAMP | | Date and time the category was created |

**Constraints/notes:** Category names should be unique.

### 4. equipment_models

**Purpose:** Stores equipment model and manufacturer information associated with an equipment category.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| model_id | INTEGER | PK | Unique identifier for each equipment model |
| category_id | INTEGER | FK | References `equipment_categories.category_id` |
| model_name | VARCHAR(100) | | Name or designation of the equipment model |
| manufacturer | VARCHAR(80) | | Manufacturer of the model |
| description | TEXT | | Additional model information |
| created_at | TIMESTAMP | | Date and time the model record was created |

**Constraints/notes:** Each model belongs to a category. A category may have multiple models.

### 5. mining_sites

**Purpose:** Stores the mining locations where equipment is assigned or operated.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| site_id | INTEGER | PK | Unique identifier for each mining site |
| site_name | VARCHAR(150) | | Name of the mining site |
| location_description | TEXT | | Geographic or operational description of the site's location |
| site_status | VARCHAR(20) | | Status of the site (Active or Inactive) |
| created_at | TIMESTAMP | | Date and time the site record was created |

**Constraints/notes:** `site_status` field will allow only Active or Inactive.

### 6. equipment

**Purpose:** Stores equipment identification, specifications, current site, condition, and operational status for each registered equipment item.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| equipment_id | INTEGER | PK | Unique identifier for each equipment item |
| asset_code | VARCHAR(50) | UQ | Unique internal equipment identification code |
| equipment_name | VARCHAR(150) | | Name or designation of the equipment |
| model_id | INTEGER | FK | References `equipment_models.model_id` |
| site_id | INTEGER | FK | References `mining_sites.site_id`; current site of the equipment |
| serial_number | VARCHAR(100) | UQ | Manufacturer serial number, when available |
| purchase_date | DATE | | Date the equipment was purchased |
| operational_status | VARCHAR(30) | | Current operational status |
| condition_status | VARCHAR(30) | | Current physical condition |
| created_at | TIMESTAMP | | Date and time the equipment record was created |
| updated_at | TIMESTAMP | | Date and time the equipment record was last updated |

**Constraints/notes:** `asset_code` should be unique. Serial number is unique when provided; it may be NULL if unknown. Planned operational statuses: `Available`, `In Use`, `Under Maintenance`, and `Out of Service`. Planned condition statuses: `Good`, `Fair`, and `Poor`. `site_id` and status represent current state; assignment history is stored in `equipment_assignments`. Equipment also belongs to a category through its model's `category_id`.

### 7. equipment_assignments

**Purpose:** Records equipment assignments and preserves the history of who was responsible for equipment and where it was assigned.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| assignment_id | INTEGER | PK | Unique identifier for each assignment |
| equipment_id | INTEGER | FK | References `equipment.equipment_id` |
| site_id | INTEGER | FK | References `mining_sites.site_id`; site where equipment is assigned |
| assigned_by | INTEGER | FK | References `users.user_id`; user who created the assignment |
| assigned_to_user_id | INTEGER | FK | References `users.user_id`; user responsible for the equipment |
| assigned_at | TIMESTAMP | | Date and time the assignment began |
| returned_at | TIMESTAMP | | Date and time the assignment ended; NULL while active |
| notes | TEXT | | Additional assignment information or notes |

**Constraints/notes:** The `returned_at` field must be `NULL` while the assignment is active or contain a timestamp that is equal to or later than `assigned_at`.

This design assumes the responsible person has a system account. If the project later needs to manage operators who do not log in, a separate employee table can be added.

### 8. maintenance_types

**Purpose:** Stores the available types of maintenance activities.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| maintenance_type_id | INTEGER | PK | Unique identifier for each maintenance type |
| type_name | VARCHAR(100) | UQ | Name of the maintenance type |
| description | TEXT | | Description of the maintenance type |
| created_at | TIMESTAMP | | Date and time the maintenance type was created |

**Constraints/notes:** Type names should be unique. Planned maintenance types include `Preventive` and `Corrective`.

### 9. maintenance_records

**Purpose:** Stores details of actual maintenance activities performed on equipment.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| maintenance_id | INTEGER | PK | Unique identifier for each maintenance record |
| equipment_id | INTEGER | FK | References `equipment.equipment_id` |
| performed_by | INTEGER | FK | References `users.user_id`; user/staff member who performed the maintenance |
| schedule_id | INTEGER | FK | References `maintenance_schedules.schedule_id`; optional link to a planned schedule |
| maintenance_type_id | INTEGER | FK | References `maintenance_types.maintenance_type_id` |
| description | TEXT | | Description of the maintenance work performed |
| maintenance_date | DATE | | Date the maintenance work took place |
| cost | DECIMAL(12,2) | | Cost of the maintenance, if known |
| status | VARCHAR(30) | | Status of the maintenance activity |
| created_at | TIMESTAMP | | Date and time the maintenance record was created |

**Constraints/notes:** `schedule_id` may be NULL for unscheduled maintenance. Planned maintenance status values: `In Progress`, `Completed`, or `Cancelled` as described in the reference data dictionary. Cost must be non-negative when provided. Maintenance type is linked by `maintenance_type_id` (not stored as a free-text type field in the ERD).

### 10. maintenance_schedules

**Purpose:** Stores planned maintenance activities and scheduled service dates.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| schedule_id | INTEGER | PK | Unique identifier for each maintenance schedule |
| equipment_id | INTEGER | FK | References `equipment.equipment_id` |
| maintenance_type_id | INTEGER | FK | References `maintenance_types.maintenance_type_id` |
| schedule_date | DATE | | Planned maintenance date |
| description | TEXT | | Description of the planned service |
| status | VARCHAR(30) | | Status of the maintenance schedule |
| created_by | INTEGER | FK | References `users.user_id`; user who created the schedule |
| created_at | TIMESTAMP | | Date and time the schedule was created |

**Constraints/notes:** Planned schedule statuses: `Scheduled`, `Completed`, and `Cancelled`. Planned maintenance types are `Preventive` or `Corrective`. When scheduled maintenance is performed, the actual work is recorded in `maintenance_records` with its `schedule_id`, and the schedule status is updated to `Completed`.

### 11. inspection_records

**Purpose:** Stores inspection results to monitor equipment condition and identify maintenance needs.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| inspection_id | INTEGER | PK | Unique identifier for each inspection record |
| equipment_id | INTEGER | FK | References `equipment.equipment_id` |
| inspected_by | INTEGER | FK | References `users.user_id`; user who performed the inspection |
| inspection_date | DATE | | Date the inspection was conducted |
| condition_status | VARCHAR(30) | | Condition observed during inspection |
| findings | TEXT | | Problems, observations, or findings identified |
| recommendations | TEXT | | Recommended corrective actions or follow-up |
| result_status | VARCHAR(30) | | Overall inspection result |
| created_at | TIMESTAMP | | Date and time the inspection record was created |

**Constraints/notes:** Condition values will include Good, Fair, and Poor. Result values will include Passed, Failed, and Requires Maintenance.

Inspection results will help inform maintenance decisions, but the system will not automatically certify that equipment is safe to operate. Such decisions remain subject to appropriate mining safety procedures.

### 12. activity_logs

**Purpose:** Records important system actions to support accountability and auditing.

| Field Name | Data Type | Key | Description |
|---|---|---|---|
| log_id | INTEGER | PK | Unique identifier for each activity log entry |
| user_id | INTEGER | FK | References `users.user_id`; user who performed the action |
| action | VARCHAR(100) | | Type of action performed |
| entity_type | VARCHAR(80) | | Type of record affected (e.g., equipment, maintenance) |
| entity_id | INTEGER | | ID of the affected record; generic/polymorphic reference |
| details | TEXT | | Additional information about the action |
| created_at | TIMESTAMP | | Date and time the action was recorded |

**Constraints/notes:** The combination of `entity_type` and `entity_id` identifies the affected record across different entity types. Since this is a polymorphic reference, the database cannot enforce a conventional foreign key from `entity_id` to all possible tables. The application must validate the reference, and audit records should be protected from unauthorized alteration or deletion.