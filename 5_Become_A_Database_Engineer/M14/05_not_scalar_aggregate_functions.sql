-- Topic: NOT + Scalar Function + Aggregate Function
-- Ei module er 3 ta main topic:
-- 1. NOT — condition ulta kora (negation)
-- 2. Scalar Function — protiti row er upor kaj kore, ekta value return kore
-- 3. Aggregate Function — onek row er upor kaj kore, ekta summary value return kore
-- Ei gulo real job e protidin lage — report, dashboard, data analysis — shob khane.

-- Step 1: NOT — Negation Operator

select * from employees
where not department = 'HR';

-- 1. NOT with comparison:
select * from employees
where not salary > 50000;

-- 2. NOT IN — list er baire:
select * from employees
where department not in ('HR', 'Engineering');

-- 3. NOT LIKE — pattern match na kore:
select * from employees
where name not like '%a'

-- 4. IS NOT NULL — null na:
select * from employees
where salary is not null;


-- Step 2: Scalar Function — Row-wise Function
-- Concept: Scalar function protiti row er upor alada alada kaj kore, ar protiti row er jonno ekta value return kore. Mane: 5 row er table e scalar function 5 ta value dey.


-- UPPER()    --> UPPER(first_name)
-- LOWER()	   --> LOWER(department)
-- LENGTH()   --> LENGTH(first_name)
-- ROUND()    --> ROUND(salary, 0)
-- ABS()      --> ABS(-500)
-- NOW()      --> NOW()
-- COALESCE() --> COALESCE(salary, 0)
-- CONCAT()   --> CONCAT(first_name, ' ', last_name)


select name,
  upper(name) as "Name",
  length(name) as "Name Length",
  salary * 12 as "Yearly Salary"
  from employees;


select * from employees
where length(name) > 13;


--  Step 3: Aggregate Function — Summary Function

-- COUNT() =	Row count -->   COUNT(*)
-- SUM()   =	Total	  -->   SUM(salary)
-- AVG()	=   Average	  -->   AVG(salary)
-- MIN()	=   Smalles   -->   MIN(salary)
-- MAX()	=   Largest	  -->   MAX(salary)


select count(*) as "Total Employee",
      sum(salary) as "Total Salary",
      avg(salary) as "Avg Salary",
      min(salary) as "Min salary",
      max(salary) as "Max Salary"
  from employees;


SELECT COUNT(*) AS total_rows,
       COUNT(salary) AS non_null_salary,
       COUNT(DISTINCT department) AS unique_departments
FROM employees;



select department, avg(salary) as avg_salary from employees
group by department
having avg(salary) > 40000;
