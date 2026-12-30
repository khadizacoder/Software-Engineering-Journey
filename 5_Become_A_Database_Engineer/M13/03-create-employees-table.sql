-- Module 13: Create Employees Table

create table if not exists employees(
    id uuid primary key default gen_random_uuid(),
    name varchar(200) not null,
    email varchar(200) unique not null,
    bio text,
    birth_date date,
    created_at timestamptz default now()
);

-- Insert Employee
insert into employees(name, email, bio, birth_date)
values(
    'habiba',
    'habiba@gmail.com',
    'i am software engineer',
    '2004-04-12'
);


-- View Employees
select * from employees;