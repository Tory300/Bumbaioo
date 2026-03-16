-- Bumbaioo E-commerce Database Schema (MySQL)
-- Run this script to create the database and tables for the demo

-- Create database
CREATE DATABASE IF NOT EXISTS bumbaioo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bumbaioo;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category_id VARCHAR(50) NOT NULL,
    image_urls JSON,
    sizes JSON,
    in_stock BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX idx_category (category_id),
    INDEX idx_price (price),
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36),
    status VARCHAR(50) DEFAULT 'pending',
    total_amount DECIMAL(10, 2) NOT NULL,
    shipping_address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user (user_id),
    INDEX idx_status (status),
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id VARCHAR(36) PRIMARY KEY,
    order_id VARCHAR(36) NOT NULL,
    product_id VARCHAR(36) NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    selected_size VARCHAR(20),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_order (order_id),
    INDEX idx_product (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default categories
INSERT INTO categories (id, name, description, image_url) VALUES
('rings', 'Rings', 'Premium steel and metal rings', '/categories/rings.jpg'),
('chains', 'Chains', 'Bold chains and necklaces', '/categories/chains.jpg'),
('glasses', 'Glasses', 'Sunglasses and optical frames', '/categories/glasses.jpg'),
('caps', 'Caps', 'Snapbacks and dad hats', '/categories/caps.jpg'),
('bracelets', 'Bracelets', 'Wristwear and bangles', '/categories/bracelets.jpg'),
('accessories', 'Accessories', 'Additional streetwear items', '/categories/accessories.jpg');

-- Insert sample products
INSERT INTO products (id, name, description, price, category_id, image_urls, sizes, in_stock) VALUES
('1', 'Steel Ring - Midnight', 'Premium stainless steel ring with matte black finish', 49.99, 'rings', '[]', '["6","7","8","9","10","11"]', true),
('2', 'Steel Chain - Raven', 'Heavy-duty stainless steel chain with custom link design', 89.99, 'chains', '[]', '["18","20","22","24"]', true),
('3', 'Aviator Glasses - Shadow', 'Classic aviator style with dark tinted lenses', 129.99, 'glasses', '[]', NULL, true),
('4', 'Snapback Cap - Onyx', 'Structured snapback with embroidered logo', 39.99, 'caps', '[]', '["S/M","L/XL"]', true),
('5', 'Steel Ring - Chrome', 'Polished chrome finish stainless steel ring', 59.99, 'rings', '[]', '["6","7","8","9","10","11"]', true),
('6', 'Cuban Chain - Gold', '18K gold plated Cuban link chain', 199.99, 'chains', '[]', '["20","22","24"]', true),
('7', 'Wayfarer Glasses - Smoke', 'Retro wayfarer style with smoke gradient lenses', 149.99, 'glasses', '[]', NULL, true),
('8', 'Dad Hat - Gray', 'Classic dad hat with curved brim', 29.99, 'caps', '[]', '["One Size"]', true);

-- Create demo user (password: demo123)
INSERT INTO users (id, email, name, password_hash) VALUES
('demo-user-1', 'demo@bumbaioo.com', 'Demo User', '$2a$10$dummy_hash_for_demo_purposes');

SELECT 'Database setup complete!' AS message;