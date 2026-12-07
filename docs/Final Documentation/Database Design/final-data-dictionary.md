# Mining Equipment Management System (MEMS)

## Data Dictionary

**Notation:** PK = Primary Key, FK = Foreign Key, UQ = Unique, NULL = Optional value.

**General Database Information:**
- Database Management System: PostgreSQL
- Total application tables: 12
- Primary key constraints: 12
- Foreign key constraints: 18
- Custom CHECK constraints: 10
- Additional unique indexes: 5
- Identifier columns use automatically generated integer values.
- Timestamp fields generally use `TIMESTAMP(6)` and are automatically populated where configured.

---

## 1. Users (`users`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| user_id | INTEGER | PK | Unique identifier of the user |
| full_name | VARCHAR(120) | NOT NULL | Full name of the user |
| email | VARCHAR(150) | UQ, NOT NULL | User's email address |
| password_hash | VARCHAR(250) | NOT NULL | Hashed user password |
| is_active | BOOLEAN | NOT NULL, DEFAULT TRUE | Indicates whether the account is active |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the account was created |
| updated_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the account was last updated |
| role_id | INTEGER | FK, NOT NULL | References `roles.role_id` |

**Notes:**
- Each user is assigned a role.
- Email addresses must be unique.
- The `updated_at` field is automatically updated through Prisma when the user record is modified.
- Passwords are stored as hashed values, not plain text.

## 2. Roles (`roles`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| role_id | INTEGER | PK | Unique identifier of the role |
| role_name | VARCHAR(100) | NOT NULL, CHECK | Name of the assigned role |
| description | TEXT | NULL | Description of the role |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the role was created |

**Notes:**
- Roles define the access permissions of users.
- The database has a CHECK constraint for `role_name`.
- `role_name` does not have a UNIQUE constraint in the current database schema.
- Application roles include Admin, Maintenance Staff, and Equipment Manager.

## 3. Equipment Categories (`equipment_categories`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| category_id | INTEGER | PK | Unique identifier of the category |
| category_name | VARCHAR(100) | UQ, NOT NULL | Name of the equipment category |
| description | TEXT | NULL | Description of the category |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the category was created |

**Notes:**
- Each equipment category has a unique category name.
- One category can have multiple equipment models.

## 4. Equipment Models (`equipment_models`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| model_id | INTEGER | PK | Unique identifier of the equipment model |
| category_id | INTEGER | FK, NOT NULL | References `equipment_categories.category_id` |
| model_name | VARCHAR(100) | NOT NULL | Name of the equipment model |
| manufacturer | VARCHAR(80) | NOT NULL | Manufacturer of the equipment model |
| description | TEXT | NULL | Description of the model |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the model was created |

**Notes:**
- Each equipment model belongs to one equipment category.
- A category can have multiple equipment models.
- A composite UNIQUE constraint prevents duplicate combinations of `category_id`, `model_name`, and `manufacturer`.

## 5. Mining Sites (`mining_sites`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| site_id | INTEGER | PK | Unique identifier of the mining site |
| site_name | VARCHAR(150) | NOT NULL | Name of the mining site |
| location_description | TEXT | NULL | Description of the site's location |
| site_status | VARCHAR(20) | NOT NULL, CHECK | Current status of the mining site |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the site was created |

**Notes:**
- Mining sites represent the locations where equipment may be assigned.
- The `site_status` field is restricted by a CHECK constraint.
- Site names are not unique in the current database schema.

## 6. Equipment (`equipment`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| equipment_id | INTEGER | PK | Unique identifier of the equipment |
| asset_code | VARCHAR(50) | UQ, NOT NULL | Unique asset code of the equipment |
| equipment_name | VARCHAR(150) | NOT NULL | Name of the equipment |
| model_id | INTEGER | FK, NOT NULL | References `equipment_models.model_id` |
| site_id | INTEGER | FK, NOT NULL | References `mining_sites.site_id` |
| serial_number | VARCHAR(100) | UQ, NULL | Unique serial number of the equipment |
| purchase_date | DATE | NULL | Date the equipment was purchased |
| operational_status | VARCHAR(30) | NOT NULL, CHECK | Current operational status |
| condition_status | VARCHAR(30) | NOT NULL, CHECK | Physical condition of the equipment |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the equipment record was created |
| updated_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the equipment record was last updated |

**Notes:**
- Each equipment record is connected to one equipment model and one mining site.
- Asset codes must be unique.
- Serial numbers must be unique when provided. The field allows NULL values.
- Operational status and condition status are restricted by CHECK constraints.
- The `updated_at` field is automatically updated through Prisma when the equipment record is modified.

## 7. Equipment Assignments (`equipment_assignments`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| assignment_id | INTEGER | PK | Unique identifier of the assignment |
| equipment_id | INTEGER | FK, NOT NULL | References `equipment.equipment_id` |
| site_id | INTEGER | FK, NOT NULL | References `mining_sites.site_id` |
| assigned_by | INTEGER | FK, NOT NULL | References `users.user_id` |
| assigned_to_user_id | INTEGER | FK, NOT NULL | References `users.user_id` |
| assigned_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the equipment was assigned |
| returned_at | TIMESTAMP(6) | NULL, CHECK | Date and time the equipment was returned |
| notes | TEXT | NULL | Additional assignment information |

**Notes:**
- Each assignment connects equipment, a mining site, the assigning user, and the responsible user.
- `assigned_by` identifies the user who created the assignment.
- `assigned_to_user_id` identifies the user responsible for the equipment.
- `returned_at` may remain NULL while the assignment is active.
- A CHECK constraint validates the return date against the assignment date.

## 8. Maintenance Types (`maintenance_types`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| maintenance_type_id | INTEGER | PK | Unique identifier of the maintenance type |
| type_name | VARCHAR(100) | NOT NULL | Name of the maintenance type |
| description | TEXT | NULL | Description of the maintenance type |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the maintenance type was created |

**Notes:**
- Maintenance types classify the maintenance activities performed on equipment.
- `type_name` does not have a UNIQUE constraint in the current database schema.

## 9. Maintenance Records (`maintenance_records`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| maintenance_id | INTEGER | PK | Unique identifier of the maintenance record |
| equipment_id | INTEGER | FK, NOT NULL | References `equipment.equipment_id` |
| performed_by | INTEGER | FK, NOT NULL | References `users.user_id` |
| schedule_id | INTEGER | FK, NULL | References `maintenance_schedules.schedule_id` |
| maintenance_type_id | INTEGER | FK, NOT NULL | References `maintenance_types.maintenance_type_id` |
| description | TEXT | NULL | Details of the maintenance activity |
| maintenance_date | DATE | NOT NULL | Date the maintenance was performed |
| cost | DECIMAL(12,2) | NOT NULL, CHECK | Total cost of the maintenance |
| status | VARCHAR(30) | NOT NULL, CHECK | Current status of the maintenance record |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the record was created |

**Notes:**
- Each maintenance record is connected to equipment, a maintenance type, and the user who performed the maintenance.
- `schedule_id` is optional for maintenance activities that are not associated with a schedule.
- The cost must be non-negative and supports two decimal places.
- The status field is restricted by a CHECK constraint.

## 10. Maintenance Schedules (`maintenance_schedules`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| schedule_id | INTEGER | PK | Unique identifier of the maintenance schedule |
| equipment_id | INTEGER | FK, NOT NULL | References `equipment.equipment_id` |
| maintenance_type_id | INTEGER | FK, NOT NULL | References `maintenance_types.maintenance_type_id` |
| schedule_date | DATE | NOT NULL | Planned date of maintenance |
| description | TEXT | NULL | Details of the scheduled maintenance |
| status | VARCHAR(30) | NOT NULL, CHECK | Current status of the schedule |
| created_by | INTEGER | FK, NOT NULL | References `users.user_id` |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the schedule was created |

**Notes:**
- Each schedule is associated with one equipment item and one maintenance type.
- `created_by` identifies the user who created the schedule.
- The status field is restricted by a CHECK constraint.
- A maintenance record may reference a schedule when the scheduled maintenance is performed.

## 11. Inspection Records (`inspection_records`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| inspection_id | INTEGER | PK | Unique identifier of the inspection record |
| equipment_id | INTEGER | FK, NOT NULL | References `equipment.equipment_id` |
| inspected_by | INTEGER | FK, NOT NULL | References `users.user_id` |
| inspection_date | DATE | NOT NULL | Date the inspection was conducted |
| condition_status | VARCHAR(30) | NOT NULL, CHECK | Physical condition of the equipment |
| findings | TEXT | NULL | Findings recorded during inspection |
| recommendations | TEXT | NULL | Recommended actions based on the inspection |
| result_status | VARCHAR(30) | NOT NULL, CHECK | Result of the inspection |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the inspection record was created |

**Notes:**
- Each inspection record is associated with one equipment item and one inspecting user.
- The condition and result status fields are restricted by CHECK constraints.
- Findings and recommendations are optional.

## 12. Activity Logs (`activity_logs`)

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| log_id | INTEGER | PK | Unique identifier of the activity log |
| user_id | INTEGER | FK, NOT NULL | References `users.user_id` |
| action | VARCHAR(100) | NOT NULL | Type of action performed |
| entity_type | VARCHAR(80) | NOT NULL | Type of record affected |
| entity_id | INTEGER | NOT NULL | Identifier of the affected record |
| details | TEXT | NULL | Additional information about the activity |
| created_at | TIMESTAMP(6) | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Date and time the activity was recorded |

**Notes:**
- Activity logs record important actions performed by system users.
- `entity_type` and `entity_id` identify the affected record.
- `entity_id` is not a conventional foreign key because it may refer to records from different tables.
- Each activity log is associated with the user who performed the action.

---

## Database Constraint Summary

| Constraint Type | Count | Description |
|---|---:|---|
| Primary Keys | 12 | One primary key for each application table |
| Foreign Keys | 18 | Relationships between application tables |
| Custom CHECK Constraints | 10 | Validation rules for selected columns |
| Additional Unique Indexes | 5 | Unique values and combinations aside from primary keys |

**Additional Unique Indexes:**

1. `users.email`
2. `equipment.asset_code`
3. `equipment.serial_number`
4. `equipment_categories.category_name`
5. `equipment_models(category_id, model_name, manufacturer)`

**Note:** PostgreSQL also creates internal NOT NULL constraints, which are not included in the count of the 10 custom CHECK constraints. The Prisma migration table, `_prisma_migrations`, is excluded from the 12 application tables.