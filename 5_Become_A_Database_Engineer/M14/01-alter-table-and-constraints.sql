-- 14-1: ALTER Table & Constraints

create database school encoding(UTF8);

create table if not exists employe(
    id serial primary key,
    name varchar(255),
    age int
);

-- Rename table name
alter table employe rename to employee;

-- Add a new column
alter table employee add column email varchar(100);

-- Drop column
alter table employee drop column email;

-- Rename a column
alter table employee rename column name to user_name;

-- Modifying constraint
alter table employee alter column user_name type varchar(50);

-- Add constraint 
alter table employee alter column email set not null;

-- Drop constraint
alter table employee alter column email drop not null;
