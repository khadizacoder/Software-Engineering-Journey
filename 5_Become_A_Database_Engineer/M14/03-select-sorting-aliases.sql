create table if not exists students(
  id serial primary key,
  name varchar(255),
  country varchar(50),
  age smallint
);

-- insert into students(name, country, age)
-- values
--   ('John Smith', 'USA', 20),
--   ('Emma Johnson', 'UK', 22),
--   ('Michael Brown', 'Canada', 19),
--   ('Sophia Davis', 'Australia', 21),
--   ('James Wilson', 'USA', 23),
--   ('Oliver Taylor', 'UK', 20),
--   ('Ava Anderson', 'USA', 19),
--   ('William Martinez', 'Spain', 24),
--   ('Isabella Garcia', 'Mexico', 22),
--   ('Lucas Rodriguez', 'Argentina', 21),
--   ('Mia Thomas', 'Canada', 20),
--   ('Ethan Jackson', 'Australia', 23),
--   ('Charlotte White', 'UK', 19),
--   ('Daniel Harris', 'USA', 22),
--   ('Amelia Martin', 'France', 21);


-- Step 1: ORDER BY — Sorting er Basics

select name, age from students
order by age;  -- Default asc order e asbe


-- Step 2: ASC vs DESC — Direction Control

select name from students
order by name asc;

select name from students
order by name desc;


-- Step 3: Aliases (AS) — Column er Naam Change

select name as "Student Name", age as "Student Age" from students;

select st.name, st.age from students as st
order by st.age desc;


-- Step 4: Multiple Column Sorting

select name as "Student Name", age as "Student Age" from students
order by name asc, age desc;

-- Age name A → Z sort hoy
-- Same name er moddhe age boro → chhoto sort hoy


-- Step 5: ORDER BY e Alias Use Kora

select name, age as a from students
order by a asc;


-- Step 6: ORDER BY e Column Number / Expression

select name, age * 12 as yearly from students
order by age * 12 desc;

select name, salary * 12 as yearly from employee
order by salary * 12 desc;



-- Step 7: Hands-on Practice
create table if not exists employees(
  id serial primary key,
  name varchar(50),
  department varchar(50),
  salary int,
  hire_date date
);

-- INSERT INTO employees (name, department, salary, hire_date)
-- VALUES
--   ('John Smith', 'Engineering', 75000, '2022-01-15'),
--   ('Emma Johnson', 'Marketing', 60000, '2021-06-20'),
--   ('Michael Brown', 'Sales', 55000, '2023-03-10'),
--   ('Sophia Davis', 'HR', 50000, '2020-11-05'),
--   ('James Wilson', 'Engineering', 80000, '2019-09-01'),
--   ('Oliver Taylor', 'Finance', 65000, '2022-07-12'),
--   ('Ava Anderson', 'Marketing', 58000, '2023-01-25'),
--   ('William Martinez', 'Sales', 52000, '2021-04-18'),
--   ('Isabella Garcia', 'HR', 48000, '2022-10-30'),
--   ('Lucas Rodriguez', 'Engineering', 72000, '2020-02-14');

-- Task 1: Sob employee er naam o salary dekhao, salary boro theke chhoto.
select name, salary from employees
order by salary asc;


-- Task 2: Department A-Z, same department e salary boro theke chhoto.
select name, salary, department from employees
order by department asc, salary desc;


-- Task 3: Output e column er naam "Employee" o "Pay" dekhao, pay onujayi sort.
select name as "Employee", salary * 12 as "Yeary Pay" from employees
order by salary * 12 desc;
