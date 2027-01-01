-- Task 1: Database তৈরি ও Drop করা

-- create database bookstore_test encoding 'UTF8';
-- drop database if exists bookstore_test;

-- ERROR: cannot drop the currently open database
-- DETAIL: The database "bookstore_test" is currently in use by the current session.

-- Session টি সেই database এর সাথে active connection ধরে রেখেছে
-- Drop করলে session এর data access ভেঙে যাবে


-- Task 2: Character, Date ও UUID Data Type প্রয়োগ
create table if not exists book_logs(
  log_id uuid primary key default gen_random_uuid(),
  action_code char(5) check(length(action_code) = 5),
  description text,
  log_date date,
  created_at timestamptz default now() -- current
);

-- Task 3: Column Constraints (PG স্টাইল)
create table if not exists members(
  member_id serial primary key,
  username varchar(40) not null constraint uq_username unique,
  age smallint check(age >= 12 and age <= 100),
  status varchar(15) default 'active',
  joined_on date not null default current_date
);

-- Task 4: Multiple Constraints (Column + Table Level)
create table if not exists orders(
  order_id serial primary key,
  product_name varchar(50)
);

create table if not exists books(
  book_id serial primary key,
  book_name varchar(50)
);

create table if not exists order_details(
  order_detail_id serial primary key,
  order_id integer not null references orders(order_id),
  book_id integer not null references books(book_id),
  regular_price numeric(10, 2) check(regular_price > 0),
  discount_price decimal(10, 2) check(discount_price > 0),
  check(discount_price < regular_price)
);

-- Task 5: Multiple Row Insert ও Constraint Violation পরীক্ষা
-- orders এ data
-- INSERT INTO orders (product_name) 
-- VALUES 
--   ('Order 1'), 
--   ('Order 2');

-- books এ data
-- INSERT INTO books (book_name) 
--   VALUES 
--   ('Book A'), 
--   ('Book B'), 
--   ('Book C');

-- INSERT INTO order_details (order_id, book_id, regular_price, discount_price)
-- VALUES
--   (1, 1, 500.00, 450.00),
--   (1, 2, 300.00, 250.00);

-- select * from order_details;

-- Task 6: DEFAULT ও RETURNING
-- insert into members(member_id, username)
-- values
--   (3, 'hridoy'),
--   (4, 'amina')
--   returning member_id , username, status, joined_on;

-- Task 7: INSERT ... SELECT (Method of Insert)
create table if not exists customers(
  id serial primary key,
  first_name varchar(100),
  last_name varchar(100),
  email varchar(100) unique not null,
  country varchar(20)
);

-- insert into customers(first_name, last_name, email, country)
-- VALUES
--   ('John', 'Smith', 'john@email.com', 'USA'),
--   ('Emma', 'Johnson', 'emma@email.com', 'UK'),
--   ('Michael', 'Brown', 'michael@email.com', 'Canada'),
--   ('Sophia', 'Davis', 'sophia@email.com', 'Australia'),
--   ('James', 'Wilson', 'james@email.com', 'USA');

create table if not exists vip_candidates(
  first_name varchar(50),
  last_name varchar(50),
  email varchar(100)
);

-- insert into vip_candidates(first_name, last_name, email)
-- select first_name, last_name, email from customers
-- where country in ('USA', 'UK');

-- select * from vip_candidates;


-- Task 8: ON CONFLICT (DO NOTHING বনাম DO UPDATE)

-- insert into customers(id, first_name, last_name, email, country)
-- VALUES
--   (1, 'habiba', 'khatun', 'habiba@email.com', 'BD')
--   ON CONFLICT (id) DO NOTHING;


-- insert into customers(id, first_name, last_name, email, country)
-- VALUES
--   (1, 'habiba', 'khatun', 'habiba@email.com', 'India')
--   on conflict (id) do update set country = excluded.country;


-- Column name ছাড়া insert করলে column এর order/সংখ্যার উপর নির্ভর করতে হয়।
-- কোনো column drop হলে বা order বদলালে ভুল মান বসতে পারে বা error আসতে পারে।

-- orders table এর foreign key customers কে reference করছে, তাই customers drop করা যায় না 
-- আগে orders drop করতে হবে বা CASCADE ব্যবহার করতে হবে।


-- create temp_drop_test table
create table if not exists temp_drop_test(
  id serial primary key,
  name varchar(100)
);

-- create temp_view table
-- create view temp_view as select * from temp_drop_test;

-- CASCADE দিয়ে drop
drop table temp_drop_test cascade;

-- select * from temp_view;
