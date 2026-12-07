/*
  Warnings:

  - A unique constraint covering the columns `[category_id,model_name,manufacturer]` on the table `equipment_models` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "equipment_models_category_id_model_name_manufacturer_key" ON "equipment_models"("category_id", "model_name", "manufacturer");
