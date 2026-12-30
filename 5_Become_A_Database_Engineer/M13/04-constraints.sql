-- Module 13: Database Constraints

CREATE TABLE IF NOT EXISTS peoples (
    id SERIAL,
    user_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    age SMALLINT CHECK (age >= 18),
    is_active BOOLEAN DEFAULT TRUE,

    PRIMARY KEY (id, email),
    UNIQUE (user_name, email) -- je kono akta unique hota hobe
);


-- PRIMARY KEY (id, email)
-- এখানে দুটি Column একসঙ্গে Primary Key হিসেবে কাজ করছে।
-- এটাকে বলে Composite Primary Key।
-- অর্থাৎ id এবং email-এর Combination Unique হতে হবে।


-- UNIQUE (user_name, email)
-- এর অর্থ হলো user_name এবং email দুটো একসঙ্গে Duplicate হতে পারবে না।
-- কিন্তু শুধু user_name Duplicate হতে পারবে।