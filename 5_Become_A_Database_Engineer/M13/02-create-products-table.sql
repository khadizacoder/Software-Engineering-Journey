-- Module 13: Create Products Table

CREATE TABLE IF NOT EXISTS products(
    product_id SERIAL PRIMARY KEY,
    product_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL DEFAULT 0,
    is_available BOOLEAN NOT NULL DEFAULT TRUE
);

-- Insert product

INSERT INTO products(name, quantity)
VALUES('mous', 344);

-- View product
SELECT * FROM products;