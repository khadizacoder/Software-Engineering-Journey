-- Step 1: DISTINCT — Duplicate Bad Diye Unique Value

select distinct department from employees;
select distinct country from students;
select distinct department, salary from employees;


-- Step 2: WHERE — Condition Diye Row Filter
select name, salary from employees
where salary > 60000;


-- Step 4: Logical Operators — AND, OR, NOT

-- AND: dutoi condition true hote hobe
select name, salary, department from employees
where salary > 50000 and department = 'Marketing';


-- OR: jekono ekta condition true holei hobe
select * from employees
where salary > 70000 or department = 'HR';


-- NOT: condition ulta kore
select * from employees
where department != 'HR' and department <> 'Engineering';


-- Gobir niyom: AND er priority OR er cheye beshi. Tai bracket use korun:
select * from employees
where (department = 'HR' or department = 'Engineering') and salary > 60000;


-- Step 5: BETWEEN, IN, LIKE

-- BETWEEN: range er moddhe (inclusive)
select * from employees
where salary between 50000 and 60000;


-- IN: list er moddhe jekono ekta
select * from employees
where department in ('HR', 'Engineering');


-- LIKE / ILIKE: pattern match (text er jonno)
select * from employees
where name like 'A%'; 

select * from employees
where name ilike '%n'

select * from employees
where name like '%a%';

select * from employees
where name like '_a%'


-- Step 6: NULL Handling (Govir but Important)
select * from employees
where salary is null;

select * from employees
where salary is not null;


-- Step 7: DISTINCT + WHERE + ORDER BY Ekshathe
select distinct department from employees
where salary > 60000
order by department desc;


-- Step 8: Hands-on Practice

-- Task 1: Unique department gulo dekhao, A-Z sort.
select distinct department from employees
order by department asc;

-- Task 2: IT department er employee, salary boro theke chhoto.
select * from employees
where department = 'Engineering'
order by salary desc;

-- Task 3: Salary 40000–60000 er moddhe, name A-Z.
select * from employees
where salary between 40000 and 60000
order by name asc;

-- Task 4: HR ba Finance department, salary 40000 er beshi.
select * from employees
where (department = 'HR' or department = 'Finance') and salary > 40000;

-- Task 5: Name 'a' diye shesh hoy emon employee.
select * from employees
where name like '%a'
