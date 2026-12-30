-- Assignment 1: Database create and drop

-- create database library_db encoding 'UTF8';
-- select current_database();

-- drop database if exists library_db;


-- Assignment 2: Create Products Table
create table if not exists products(
  p_id serial primary key,
  p_name varchar(255) not null,
  p_price numeric(10,2) check (p_price > 0),
  quantity int default 0,
  is_available boolean default true
);

-- insert into products(p_name, p_price, quantity)
-- values
--   ('mous', 244, 11),
--   ('keyboard', 20022, 13),
--   ('monitor', 20022, 7),
--   ('monitor', 200000, 1);


-- Assignment 3: Create Employees Table
create table if not exists employees(
  id uuid primary key default gen_random_uuid(),
  name varchar(255) not null,
  email varchar(255) unique not null,
  age smallint check (age >= 18),
  created_at timestamptz default now()
);

-- insert into employees(name, email, age)
-- values
--   ('anika', 'anika@gmail.com', 22),
--   ('khadiza', 'khadiza@gmail.com', 20);


-- Assignment 4: Composite Primary Key
create table if not exists order_details(
  order_id integer,
  book_id integer,
  quantity integer not null default 1 check(quantity > 0),
  primary key(order_id, book_id)
);

-- insert into order_details(order_id, book_id,quantity)
-- values (2, 4, 20), (1, 3, 9);


-- Assignment 5: Composite UNIQUE Constraint
create table if not exists peoples(
  id serial primary key,
  user_name varchar(255) not null,
  email varchar(255) not null,
  age smallint check (age >= 18) not null,
  is_active boolean default true,

  unique(user_name, email)
);

-- insert into peoples(user_name, email, age)
-- values
--   ('khadiza', 'khadiza@gmail.com', 22),
--   ('hridoy', 'hr@gmail.com', 29),
--   ('habiba', 'habi@gmail.com', 19);

select * from peoples;


