-- Initialize the database with some basic data
-- This file runs when the PostgreSQL container starts for the first time

-- Create extensions if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- You can add initial data here if needed
-- For example, creating admin user, default categories, etc.

-- Example: Insert default product categories
-- INSERT INTO categories (name, description) VALUES 
-- ('إلكترونيات', 'أجهزة إلكترونية ومعدات تقنية'),
-- ('ملابس', 'ملابس رجالية ونسائية وأطفال'),
-- ('منزل وحديقة', 'أدوات منزلية ومستلزمات الحديقة'),
-- ('صحة وجمال', 'منتجات العناية الشخصية والصحة'),
-- ('رياضة', 'معدات رياضية وأدوات اللياقة البدنية');

-- Create indexes for better performance
-- These will be created automatically by SQLAlchemy, but you can add custom ones here