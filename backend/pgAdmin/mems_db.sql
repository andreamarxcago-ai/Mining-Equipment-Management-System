-- =====================================================
-- SECTION 1: DATABASE STRUCTURE VERIFICATION
-- =====================================================

-- 1.1 Verify all database tables
-- Expected: 12 application tables + 1 Prisma migration table

SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;


-- 1.2 Verify primary keys
-- Expected: 12 primary keys (one per application table)

SELECT
    tc.table_name,
    kcu.column_name,
    tc.constraint_name
FROM information_schema.table_constraints AS tc
JOIN information_schema.key_column_usage AS kcu
    ON tc.constraint_name = kcu.constraint_name
    AND tc.constraint_schema = kcu.constraint_schema
WHERE tc.constraint_type = 'PRIMARY KEY'
  AND tc.table_schema = 'public'
  AND tc.table_name <> '_prisma_migrations'
ORDER BY tc.table_name;


-- 1.3 Verify foreign key relationships
-- Expected: 18 foreign key relationships

SELECT
    tc.table_name,
    tc.constraint_name,
    kcu.column_name,
    ccu.table_name AS referenced_table,
    ccu.column_name AS referenced_column
FROM information_schema.table_constraints AS tc
JOIN information_schema.key_column_usage AS kcu
    ON tc.constraint_name = kcu.constraint_name
    AND tc.constraint_schema = kcu.constraint_schema
JOIN information_schema.constraint_column_usage AS ccu
    ON tc.constraint_name = ccu.constraint_name
    AND tc.constraint_schema = ccu.constraint_schema
WHERE tc.constraint_type = 'FOREIGN KEY'
  AND tc.table_schema = 'public'
ORDER BY tc.table_name, tc.constraint_name;

-- =====================================================
-- SECTION 2: DATABASE CONSTRAINTS AND INDEXES
-- =====================================================

-- 2.1 Verify CHECK constraints
-- Expected: 10 CHECK constraints

SELECT
    tc.table_name,
    tc.constraint_name,
    cc.check_clause
FROM information_schema.table_constraints AS tc
JOIN information_schema.check_constraints AS cc
    ON tc.constraint_name = cc.constraint_name
    AND tc.constraint_schema = cc.constraint_schema
WHERE tc.constraint_type = 'CHECK'
  AND tc.table_schema = 'public'
ORDER BY tc.table_name, tc.constraint_name;


-- 2.2 Verify custom unique indexes
-- Expected: 4 unique indexes
-- users.email
-- equipment_categories.category_name
-- equipment.asset_code
-- equipment.serial_number

SELECT
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
  AND indexdef LIKE 'CREATE UNIQUE INDEX%'
  AND tablename <> '_prisma_migrations'
ORDER BY tablename, indexname;


-- 2.3 Verify identity columns
-- Expected: 12 columns
-- is_identity = YES
-- identity_generation = ALWAYS

SELECT
    table_name,
    column_name,
    is_identity,
    identity_generation
FROM information_schema.columns
WHERE table_schema = 'public'
  AND is_identity = 'YES'
ORDER BY table_name;

-- =====================================================
-- SECTION 3: DATABASE COLUMN AND DATA TYPE VERIFICATION
-- =====================================================

-- 3.1 Verify all application table columns
-- Includes data types, maximum lengths, nullability,
-- and default values.

SELECT
    table_name,
    column_name,
    data_type,
    character_maximum_length,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name <> '_prisma_migrations'
ORDER BY table_name, ordinal_position;


-- 3.2 Verify maintenance_records.cost
-- Expected: NUMERIC(12,2), NOT NULL

SELECT
    column_name,
    numeric_precision,
    numeric_scale,
    is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'maintenance_records'
  AND column_name = 'cost';


-- 3.3 Verify number of columns per application table

SELECT
    table_name,
    COUNT(column_name) AS total_columns
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name <> '_prisma_migrations'
GROUP BY table_name
ORDER BY table_name;


-- 3.4 Verify Prisma migration history
-- Check that the migration was successfully applied.

SELECT
    migration_name,
    finished_at,
    rolled_back_at,
    applied_steps_count
FROM public."_prisma_migrations"
ORDER BY started_at;

-- =====================================================
-- SECTION 4: SAMPLE DATA INSERTION
-- =====================================================

-- 4.1 ROLES

INSERT INTO public.roles (role_name, description) VALUES
('Admin', 'Manages system users, settings, and overall operations.'),
('Equipment Manager', 'Manages equipment information, assignments, and mining sites.'),
('Maintenance Staff', 'Handles equipment maintenance and inspection activities.');


-- 4.2 EQUIPMENT CATEGORIES

INSERT INTO public.equipment_categories (category_name, description) VALUES
('Earthmoving Equipment', 'Equipment used for excavation and movement of earth materials.'),
('Drilling Equipment', 'Equipment used for drilling holes in mining operations.'),
('Hauling Equipment', 'Equipment used for transporting mined materials.'),
('Processing Equipment', 'Equipment used for processing extracted minerals.');


-- 4.3 MAINTENANCE TYPES

INSERT INTO public.maintenance_types (type_name, description) VALUES
('Preventive Maintenance', 'Routine maintenance performed to prevent equipment failure.'),
('Corrective Maintenance', 'Maintenance performed to fix identified equipment problems.'),
('Emergency Maintenance', 'Urgent maintenance performed when equipment unexpectedly fails.'),
('Inspection', 'Routine equipment checking and condition assessment.');


-- 4.4 MINING SITES

INSERT INTO public.mining_sites (site_name, location_description, site_status) VALUES
('North Mining Site', 'Northern section of the mining operation.', 'Active'),
('South Mining Site', 'Southern section of the mining operation.', 'Active'),
('East Mining Site', 'Eastern section of the mining operation.', 'Inactive');


-- 4.5 EQUIPMENT MODELS

INSERT INTO public.equipment_models (category_id, model_name, manufacturer, description) VALUES
(1, '320 Excavator', 'Caterpillar', 'Hydraulic excavator used for earthmoving operations.'),
(2, 'Boomer S1', 'Epiroc', 'Drilling rig used for underground mining operations.'),
(3, '777D Haul Truck', 'Caterpillar', 'Heavy-duty truck used for transporting mined materials.'),
(4, 'Nordberg C120', 'Metso', 'Jaw crusher used for primary mineral processing.');


-- 4.6 USERS

-- NOTE:
-- TEMP_HASH values are placeholders.
-- Replace with actual bcrypt password hashes before
-- performing authentication and login testing.

INSERT INTO public.users (full_name, email, password_hash, is_active, role_id) VALUES
('System Administrator', 'admin@mems.test', 'TEMP_HASH_ADMIN', TRUE, 1),
('Equipment Manager', 'manager@mems.test', 'TEMP_HASH_MANAGER', TRUE, 2),
('Maintenance Staff', 'staff@mems.test', 'TEMP_HASH_STAFF', TRUE, 3);


-- 4.7 EQUIPMENT

INSERT INTO public.equipment (
    asset_code,
    equipment_name,
    model_id,
    site_id,
    serial_number,
    purchase_date,
    operational_status,
    condition_status
) VALUES
('EQ-001', 'Caterpillar Excavator', 1, 1, 'CAT-EX-001', '2024-01-15', 'Available', 'Good'),
('EQ-002', 'Underground Drilling Rig', 2, 2, 'EPI-DR-002', '2023-06-20', 'In Use', 'Good'),
('EQ-003', 'Heavy Haul Truck', 3, 1, 'CAT-HT-003', '2022-09-10', 'Under Maintenance', 'Fair'),
('EQ-004', 'Primary Jaw Crusher', 4, 3, 'MET-JC-004', '2023-11-05', 'Out of Service', 'Poor');


-- 4.8 EQUIPMENT ASSIGNMENTS

INSERT INTO public.equipment_assignments (
    equipment_id,
    site_id,
    assigned_by,
    assigned_to_user_id,
    assigned_at,
    returned_at,
    notes
) VALUES
(1, 1, 1, 2, '2026-11-20 08:00:00', NULL, 'Excavator assigned to Equipment Manager.'),
(2, 2, 1, 3, '2026-11-21 09:00:00', NULL, 'Drilling rig assigned to Maintenance Staff.'),
(3, 1, 2, 3, '2026-11-22 10:00:00', '2026-11-25 16:00:00', 'Haul truck returned after maintenance inspection.');


-- 4.9 MAINTENANCE SCHEDULES

INSERT INTO public.maintenance_schedules (
    equipment_id,
    maintenance_type_id,
    schedule_date,
    description,
    status,
    created_by
) VALUES
(1, 1, '2026-12-10', 'Routine preventive maintenance for the excavator.', 'Scheduled', 2),
(2, 2, '2026-12-05', 'Check and repair the drilling rig hydraulic system.', 'Scheduled', 2),
(3, 1, '2026-11-28', 'Inspect and service the haul truck engine.', 'Completed', 2);


-- 4.10 MAINTENANCE RECORDS

INSERT INTO public.maintenance_records (
    equipment_id,
    performed_by,
    schedule_id,
    maintenance_type_id,
    description,
    maintenance_date,
    cost,
    status
) VALUES
(1, 3, NULL, 1, 'Routine inspection and lubrication of excavator components.', '2026-11-15', 12500.00, 'Completed'),
(2, 3, 2, 2, 'Hydraulic system troubleshooting and repair.', '2026-11-28', 18500.00, 'Completed'),
(3, 3, 3, 1, 'Engine servicing and replacement of worn components.', '2026-11-28', 25000.00, 'Completed');


-- 4.11 INSPECTION RECORDS

INSERT INTO public.inspection_records (
    equipment_id,
    inspected_by,
    inspection_date,
    condition_status,
    findings,
    recommendations,
    result_status
) VALUES
(1, 3, '2026-11-15', 'Good', 'Excavator components are functioning properly.', 'Continue routine preventive maintenance.', 'Passed'),
(2, 3, '2026-11-20', 'Fair', 'Hydraulic system shows signs of leakage.', 'Repair hydraulic components and conduct another inspection.', 'Requires Maintenance'),
(3, 3, '2026-11-22', 'Poor', 'Engine performance is below the expected operating condition.', 'Complete engine repairs before returning equipment to service.', 'Failed');


-- 4.12 ACTIVITY LOGS

INSERT INTO public.activity_logs (
    user_id,
    action,
    entity_type,
    entity_id,
    details
) VALUES
(1, 'CREATE', 'Equipment', 1, 'Created equipment record EQ-001.'),
(2, 'UPDATE', 'Equipment', 3, 'Updated equipment status for EQ-003.'),
(3, 'CREATE', 'Inspection', 1, 'Recorded inspection for EQ-001.'),
(2, 'CREATE', 'Maintenance Schedule', 1, 'Created preventive maintenance schedule for EQ-001.');

-- =====================================================
-- SECTION 5: DATA RELATIONSHIP VERIFICATION
-- =====================================================

-- 5.1 Verify roles

SELECT role_id, role_name, description
FROM public.roles
ORDER BY role_id;


-- 5.2 Verify equipment categories

SELECT category_id, category_name, description
FROM public.equipment_categories
ORDER BY category_id;


-- 5.3 Verify maintenance types

SELECT maintenance_type_id, type_name, description
FROM public.maintenance_types
ORDER BY maintenance_type_id;


-- 5.4 Verify mining sites

SELECT site_id, site_name, location_description, site_status
FROM public.mining_sites
ORDER BY site_id;


-- 5.5 Verify equipment models and their categories

SELECT
    em.model_id,
    em.model_name,
    em.manufacturer,
    ec.category_name
FROM public.equipment_models em
JOIN public.equipment_categories ec
    ON em.category_id = ec.category_id
ORDER BY em.model_id;


-- 5.6 Verify users and their assigned roles

SELECT
    u.user_id,
    u.full_name,
    u.email,
    u.is_active,
    r.role_name
FROM public.users u
JOIN public.roles r
    ON u.role_id = r.role_id
ORDER BY u.user_id;


-- 5.7 Verify equipment, models, and mining sites

SELECT
    e.equipment_id,
    e.asset_code,
    e.equipment_name,
    em.model_name,
    ms.site_name,
    e.operational_status,
    e.condition_status
FROM public.equipment e
JOIN public.equipment_models em
    ON e.model_id = em.model_id
JOIN public.mining_sites ms
    ON e.site_id = ms.site_id
ORDER BY e.equipment_id;


-- 5.8 Verify equipment assignments and assigned users

SELECT
    ea.assignment_id,
    e.asset_code,
    e.equipment_name,
    ms.site_name,
    assigner.full_name AS assigned_by,
    assignee.full_name AS assigned_to,
    ea.assigned_at,
    ea.returned_at
FROM public.equipment_assignments ea
JOIN public.equipment e
    ON ea.equipment_id = e.equipment_id
JOIN public.mining_sites ms
    ON ea.site_id = ms.site_id
JOIN public.users assigner
    ON ea.assigned_by = assigner.user_id
JOIN public.users assignee
    ON ea.assigned_to_user_id = assignee.user_id
ORDER BY ea.assignment_id;


-- 5.9 Verify maintenance schedules

SELECT
    ms.schedule_id,
    e.asset_code,
    mt.type_name,
    ms.schedule_date,
    ms.status,
    u.full_name AS created_by
FROM public.maintenance_schedules ms
JOIN public.equipment e
    ON ms.equipment_id = e.equipment_id
JOIN public.maintenance_types mt
    ON ms.maintenance_type_id = mt.maintenance_type_id
JOIN public.users u
    ON ms.created_by = u.user_id
ORDER BY ms.schedule_id;


-- 5.10 Verify maintenance records

SELECT
    mr.maintenance_id,
    e.asset_code,
    u.full_name AS performed_by,
    mr.schedule_id,
    mt.type_name,
    mr.maintenance_date,
    mr.cost,
    mr.status
FROM public.maintenance_records mr
JOIN public.equipment e
    ON mr.equipment_id = e.equipment_id
JOIN public.users u
    ON mr.performed_by = u.user_id
JOIN public.maintenance_types mt
    ON mr.maintenance_type_id = mt.maintenance_type_id
ORDER BY mr.maintenance_id;


-- 5.11 Verify inspection records

SELECT
    ir.inspection_id,
    e.asset_code,
    u.full_name AS inspected_by,
    ir.inspection_date,
    ir.condition_status,
    ir.result_status,
    ir.findings
FROM public.inspection_records ir
JOIN public.equipment e
    ON ir.equipment_id = e.equipment_id
JOIN public.users u
    ON ir.inspected_by = u.user_id
ORDER BY ir.inspection_id;


-- 5.12 Verify activity logs

SELECT
    al.log_id,
    u.full_name,
    al.action,
    al.entity_type,
    al.entity_id,
    al.details,
    al.created_at
FROM public.activity_logs al
JOIN public.users u
    ON al.user_id = u.user_id
ORDER BY al.log_id;

-- =====================================================
-- SECTION 6: SAMPLE RECORD COUNT VERIFICATION
-- =====================================================

SELECT 'roles' AS table_name, COUNT(*) AS total_records FROM public.roles
UNION ALL
SELECT 'equipment_categories', COUNT(*) FROM public.equipment_categories
UNION ALL
SELECT 'maintenance_types', COUNT(*) FROM public.maintenance_types
UNION ALL
SELECT 'mining_sites', COUNT(*) FROM public.mining_sites
UNION ALL
SELECT 'equipment_models', COUNT(*) FROM public.equipment_models
UNION ALL
SELECT 'users', COUNT(*) FROM public.users
UNION ALL
SELECT 'equipment', COUNT(*) FROM public.equipment
UNION ALL
SELECT 'equipment_assignments', COUNT(*) FROM public.equipment_assignments
UNION ALL
SELECT 'maintenance_schedules', COUNT(*) FROM public.maintenance_schedules
UNION ALL
SELECT 'maintenance_records', COUNT(*) FROM public.maintenance_records
UNION ALL
SELECT 'inspection_records', COUNT(*) FROM public.inspection_records
UNION ALL
SELECT 'activity_logs', COUNT(*) FROM public.activity_logs
ORDER BY table_name;

-- =====================================================
-- SECTION 7: INVALID DATA VALIDATION TESTS
-- =====================================================

-- 7.1 Test invalid equipment operational status
-- Expected: CHECK constraint violation

INSERT INTO public.equipment (
    asset_code,
    equipment_name,
    model_id,
    site_id,
    operational_status,
    condition_status
) VALUES (
    'TEST-INVALID',
    'Invalid Test Equipment',
    1,
    1,
    'Broken',
    'Good'
);


-- 7.2 Test invalid foreign key
-- Expected: Foreign key constraint violation

INSERT INTO public.equipment (
    asset_code,
    equipment_name,
    model_id,
    site_id,
    operational_status,
    condition_status
) VALUES (
    'TEST-FK',
    'Foreign Key Test Equipment',
    9999,
    1,
    'Available',
    'Good'
);


-- 7.3 Test duplicate asset code
-- Expected: Unique constraint violation

INSERT INTO public.equipment (
    asset_code,
    equipment_name,
    model_id,
    site_id,
    operational_status,
    condition_status
) VALUES (
    'EQ-001',
    'Duplicate Asset Test',
    1,
    1,
    'Available',
    'Good'
);


-- 7.4 Test invalid equipment assignment dates
-- Expected: CHECK constraint violation

INSERT INTO public.equipment_assignments (
    equipment_id,
    site_id,
    assigned_by,
    assigned_to_user_id,
    assigned_at,
    returned_at,
    notes
) VALUES (
    1,
    1,
    1,
    2,
    '2026-12-10 10:00:00',
    '2026-12-09 10:00:00',
    'Invalid assignment date test.'
);


-- 7.5 Test negative maintenance cost
-- Expected: CHECK constraint violation

INSERT INTO public.maintenance_records (
    equipment_id,
    performed_by,
    maintenance_type_id,
    description,
    maintenance_date,
    cost,
    status
) VALUES (
    1,
    3,
    1,
    'Negative cost test',
    '2026-12-02',
    -500.00,
    'Completed'
);

-- =====================================================
-- SECTION 8: FINAL DATABASE VERIFICATION
-- =====================================================

-- Verify that the original sample record counts remain
-- unchanged after the five invalid-data tests.

SELECT
    (SELECT COUNT(*) FROM public.roles) AS roles,
    (SELECT COUNT(*) FROM public.equipment_categories) AS equipment_categories,
    (SELECT COUNT(*) FROM public.maintenance_types) AS maintenance_types,
    (SELECT COUNT(*) FROM public.mining_sites) AS mining_sites,
    (SELECT COUNT(*) FROM public.equipment_models) AS equipment_models,
    (SELECT COUNT(*) FROM public.users) AS users,
    (SELECT COUNT(*) FROM public.equipment) AS equipment,
    (SELECT COUNT(*) FROM public.equipment_assignments) AS assignments,
    (SELECT COUNT(*) FROM public.maintenance_schedules) AS maintenance_schedules,
    (SELECT COUNT(*) FROM public.maintenance_records) AS maintenance_records,
    (SELECT COUNT(*) FROM public.inspection_records) AS inspections,
    (SELECT COUNT(*) FROM public.activity_logs) AS activity_logs;

-- =====================================================
-- SECTION 9: ADDITIONAL DATABASE VERIFICATION
-- =====================================================

-- This section contains additional SQL queries performed 
-- to verify user accounts and password hashes

-- System Administrator
-- PURPOSE: To check the Admin account details, including its
-- user ID, email, password hash, and account status.
-- This helps verify the account before updating its password hash.
SELECT user_id, full_name, email, password_hash, is_active
FROM users
WHERE email = 'admin@mems.test';

-- Update the Admin password hash
-- PURPOSE: To replace the temporary Admin password hash with
-- a valid bcrypt password hash so the Admin account
-- can successfully authenticate through the login API.
UPDATE users
SET password_hash = '$2b$10$NZ/4cuYtiDGMuCb0koVb/uVidx8n8Aruy14eQ2OMj9HM9mgO56JDK',
    updated_at = CURRENT_TIMESTAMP
WHERE email = 'admin@mems.test'
RETURNING user_id, full_name, email, is_active;

-- Equipement Manager
-- PURPOSE: To verify the Equipment Manager account and update
-- its password hash with a valid bcrypt hash for
-- authentication testing.
SELECT user_id, full_name, email, password_hash, is_active
FROM users
WHERE email = 'manager@mems.test';

-- Update the Manager password hash
UPDATE users
SET password_hash = '$2b$10$G0A/UJdksWbYlIne5BIP9eI7r7JipdcIPoRTqxNjUlW5SE5spF1O.',
    updated_at = CURRENT_TIMESTAMP
WHERE email = 'manager@mems.test'
RETURNING user_id, full_name, email, is_active;

-- Maintenance Staff
-- PURPOSE: To set a valid bcrypt password hash for the
-- Maintenance Staff account so it can be used
-- for login and role-based access testing.
SELECT user_id, full_name, email, password_hash, is_active
FROM users
WHERE email = 'staff@mems.test';

-- Update the Staff password hash
UPDATE users
SET password_hash = '$2b$10$w.pWg5vPeGZDGEFgYrijDeV3mTxFpkopi5fpbIvMhmbRzqcO8HNcq',
    updated_at = CURRENT_TIMESTAMP
WHERE email = 'staff@mems.test'
RETURNING user_id, full_name, email, is_active;