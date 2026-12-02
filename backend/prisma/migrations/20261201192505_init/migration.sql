-- CreateTable
CREATE TABLE "roles" (
    "role_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "role_name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("role_id")
);

-- CreateTable
CREATE TABLE "users" (
    "user_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "full_name" VARCHAR(120) NOT NULL,
    "email" VARCHAR(150) NOT NULL,
    "password_hash" VARCHAR(250) NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "role_id" INTEGER NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "equipment_categories" (
    "category_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "category_name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "equipment_categories_pkey" PRIMARY KEY ("category_id")
);

-- CreateTable
CREATE TABLE "equipment_models" (
    "model_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "category_id" INTEGER NOT NULL,
    "model_name" VARCHAR(100) NOT NULL,
    "manufacturer" VARCHAR(80) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "equipment_models_pkey" PRIMARY KEY ("model_id")
);

-- CreateTable
CREATE TABLE "mining_sites" (
    "site_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "site_name" VARCHAR(150) NOT NULL,
    "location_description" TEXT,
    "site_status" VARCHAR(20) NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "mining_sites_pkey" PRIMARY KEY ("site_id")
);

-- CreateTable
CREATE TABLE "equipment" (
    "equipment_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "asset_code" VARCHAR(50) NOT NULL,
    "equipment_name" VARCHAR(150) NOT NULL,
    "model_id" INTEGER NOT NULL,
    "site_id" INTEGER NOT NULL,
    "serial_number" VARCHAR(100),
    "purchase_date" DATE,
    "operational_status" VARCHAR(30) NOT NULL,
    "condition_status" VARCHAR(30) NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "equipment_pkey" PRIMARY KEY ("equipment_id")
);

-- CreateTable
CREATE TABLE "equipment_assignments" (
    "assignment_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "equipment_id" INTEGER NOT NULL,
    "site_id" INTEGER NOT NULL,
    "assigned_by" INTEGER NOT NULL,
    "assigned_to_user_id" INTEGER NOT NULL,
    "assigned_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "returned_at" TIMESTAMP(6),
    "notes" TEXT,

    CONSTRAINT "equipment_assignments_pkey" PRIMARY KEY ("assignment_id")
);

-- CreateTable
CREATE TABLE "maintenance_types" (
    "maintenance_type_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "type_name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "maintenance_types_pkey" PRIMARY KEY ("maintenance_type_id")
);

-- CreateTable
CREATE TABLE "maintenance_schedules" (
    "schedule_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "equipment_id" INTEGER NOT NULL,
    "maintenance_type_id" INTEGER NOT NULL,
    "schedule_date" DATE NOT NULL,
    "description" TEXT,
    "status" VARCHAR(30) NOT NULL,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "maintenance_schedules_pkey" PRIMARY KEY ("schedule_id")
);

-- CreateTable
CREATE TABLE "maintenance_records" (
    "maintenance_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "equipment_id" INTEGER NOT NULL,
    "performed_by" INTEGER NOT NULL,
    "schedule_id" INTEGER,
    "maintenance_type_id" INTEGER NOT NULL,
    "description" TEXT,
    "maintenance_date" DATE NOT NULL,
    "cost" DECIMAL(12,2) NOT NULL,
    "status" VARCHAR(30) NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "maintenance_records_pkey" PRIMARY KEY ("maintenance_id")
);

-- CreateTable
CREATE TABLE "inspection_records" (
    "inspection_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "equipment_id" INTEGER NOT NULL,
    "inspected_by" INTEGER NOT NULL,
    "inspection_date" DATE NOT NULL,
    "condition_status" VARCHAR(30) NOT NULL,
    "findings" TEXT,
    "recommendations" TEXT,
    "result_status" VARCHAR(30) NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "inspection_records_pkey" PRIMARY KEY ("inspection_id")
);

-- CreateTable
CREATE TABLE "activity_logs" (
    "log_id" INTEGER GENERATED ALWAYS AS IDENTITY NOT NULL,
    "user_id" INTEGER NOT NULL,
    "action" VARCHAR(100) NOT NULL,
    "entity_type" VARCHAR(80) NOT NULL,
    "entity_id" INTEGER NOT NULL,
    "details" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "activity_logs_pkey" PRIMARY KEY ("log_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "equipment_categories_category_name_key" ON "equipment_categories"("category_name");

-- CreateIndex
CREATE UNIQUE INDEX "equipment_asset_code_key" ON "equipment"("asset_code");

-- CreateIndex
CREATE UNIQUE INDEX "equipment_serial_number_key" ON "equipment"("serial_number");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("role_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "equipment_models" ADD CONSTRAINT "equipment_models_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "equipment_categories"("category_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "equipment" ADD CONSTRAINT "equipment_model_id_fkey" FOREIGN KEY ("model_id") REFERENCES "equipment_models"("model_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "equipment" ADD CONSTRAINT "equipment_site_id_fkey" FOREIGN KEY ("site_id") REFERENCES "mining_sites"("site_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "equipment_assignments" ADD CONSTRAINT "equipment_assignments_equipment_id_fkey" FOREIGN KEY ("equipment_id") REFERENCES "equipment"("equipment_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "equipment_assignments" ADD CONSTRAINT "equipment_assignments_site_id_fkey" FOREIGN KEY ("site_id") REFERENCES "mining_sites"("site_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "equipment_assignments" ADD CONSTRAINT "equipment_assignments_assigned_by_fkey" FOREIGN KEY ("assigned_by") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "equipment_assignments" ADD CONSTRAINT "equipment_assignments_assigned_to_user_id_fkey" FOREIGN KEY ("assigned_to_user_id") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenance_schedules" ADD CONSTRAINT "maintenance_schedules_equipment_id_fkey" FOREIGN KEY ("equipment_id") REFERENCES "equipment"("equipment_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenance_schedules" ADD CONSTRAINT "maintenance_schedules_maintenance_type_id_fkey" FOREIGN KEY ("maintenance_type_id") REFERENCES "maintenance_types"("maintenance_type_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenance_schedules" ADD CONSTRAINT "maintenance_schedules_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenance_records" ADD CONSTRAINT "maintenance_records_equipment_id_fkey" FOREIGN KEY ("equipment_id") REFERENCES "equipment"("equipment_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenance_records" ADD CONSTRAINT "maintenance_records_performed_by_fkey" FOREIGN KEY ("performed_by") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenance_records" ADD CONSTRAINT "maintenance_records_schedule_id_fkey" FOREIGN KEY ("schedule_id") REFERENCES "maintenance_schedules"("schedule_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "maintenance_records" ADD CONSTRAINT "maintenance_records_maintenance_type_id_fkey" FOREIGN KEY ("maintenance_type_id") REFERENCES "maintenance_types"("maintenance_type_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspection_records" ADD CONSTRAINT "inspection_records_equipment_id_fkey" FOREIGN KEY ("equipment_id") REFERENCES "equipment"("equipment_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspection_records" ADD CONSTRAINT "inspection_records_inspected_by_fkey" FOREIGN KEY ("inspected_by") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activity_logs" ADD CONSTRAINT "activity_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;



-- AddCheckConstraint
ALTER TABLE "mining_sites"
ADD CONSTRAINT "mining_sites_site_status_check"
CHECK ("site_status" IN ('Active', 'Inactive'));

-- AddCheckConstraint
ALTER TABLE "equipment"
ADD CONSTRAINT "equipment_operational_status_check"
CHECK ("operational_status" IN ('Available', 'In Use', 'Under Maintenance', 'Out of Service'));

-- AddCheckConstraint
ALTER TABLE "equipment"
ADD CONSTRAINT "equipment_condition_status_check"
CHECK ("condition_status" IN ('Good', 'Fair', 'Poor'));

-- AddCheckConstraint
ALTER TABLE "inspection_records"
ADD CONSTRAINT "inspection_records_condition_status_check"
CHECK ("condition_status" IN ('Good', 'Fair', 'Poor'));

-- AddCheckConstraint
ALTER TABLE "inspection_records"
ADD CONSTRAINT "inspection_records_result_status_check"
CHECK ("result_status" IN ('Passed', 'Failed', 'Requires Maintenance'));

-- AddCheckConstraint
ALTER TABLE "maintenance_records"
ADD CONSTRAINT "maintenance_records_status_check"
CHECK ("status" IN ('In Progress', 'Completed', 'Cancelled'));

-- AddCheckConstraint
ALTER TABLE "maintenance_schedules"
ADD CONSTRAINT "maintenance_schedules_status_check"
CHECK ("status" IN ('Scheduled', 'Completed', 'Cancelled'));

-- AddCheckConstraint
ALTER TABLE "equipment_assignments"
ADD CONSTRAINT "equipment_assignments_returned_at_check"
CHECK ("returned_at" IS NULL OR "returned_at" >= "assigned_at");

-- AddCheckConstraint
ALTER TABLE "maintenance_records"
ADD CONSTRAINT "maintenance_records_cost_check"
CHECK ("cost" >= 0);

-- AddCheckConstraint
ALTER TABLE "roles"
ADD CONSTRAINT "roles_role_name_check"
CHECK ("role_name" IN ('Admin', 'Equipment Manager', 'Maintenance Staff'));
