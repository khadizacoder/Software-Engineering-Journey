-- 15-1: Handling NULL With COALESCE

select * from employees where title is null;
select * from employees where title is not null;

select coalesce(null, 2, 3);

select name, department, salary,
  coalesce(title, 'Not Provided') as "Title"
  from employees;



-- 15-2: LIMIT, OFFSET Pagination
select * from employees limit 5;
select * from employees limit 5 offset 5;

select * from employees
where department in ('Engineering', 'HR') limit 4 offset 2;

select * from employees
where department in ('Engineering', 'HR')
order by salary asc limit 4 offset 5;



-- 15-3: Updating Data
update employees set title = 'default title'
where title is null;

update employees set department = 'Manager', salary = 90000
where department ilike 'm%';

update employees set salary = 10000
where department = 'HR' or department = 'Manager';

update employees set salary = 30000
where department in ('HR', 'Manager');



-- 15-4: Deleting Data
select * employees;

select * from employees where salary < 45000

delete from employees where salary < 45000 and department = 'HR';



-- 15-5: GROUP BY Explained
select country, avg(age) as age from students
group by country;


-- count students by country
select country, count(*) as count_country from students
group by country;


-- count students by grade
select grade, count(*) as count_grade from students
group by grade;



-- 15-6: GROUP BY With HAVING

select country, count(*) from students
group by country
having count(*) > 2;

select country, avg(age) from students
group by  country
having avg(age) > 21;


-- 15-8: Adding Foreign Key Constraint
create table if not exists users(
  id serial primary key,
  name varchar(50) not null
);

create table if not exists posts(
  id serial primary key,
  title text,
  user_id int references users(id)
);

insert into users(name) values
('Akash'),
('Batash'),
('Sagor'),
('Nodi');

insert into posts(title, user_id) values
('my query runs, result wrong', 2),
('null broke my whole report', 4),
('select star, pray later 🙏', 1),
('forgot where, deleted everything 💀', 4);


-- 15-9: Understanding Inner Join

insert into posts(title) values ('coalesce saved my salary report ✅');
insert into users(name) values ('Choco');

select title, name from posts
join users on posts.user_id = users.id;

select * from posts
join users on posts.user_id = users.id;

select p.id, title, name from posts as p
join users as u on p.user_id = u.id;



-- 15-10: Left Join Made Easy

select posts.id, title, name from posts
left join users on posts.user_id = users.id;

select p.id, title, name from posts as p
left join users as u on p.user_id = u.id;

select * from posts as p
left join users as u on p.user_id = u.id;

select * from users as u
left join posts as p on p.user_id = u.id;  -- left outer join --> deta pari


-- 15-11: Right & Full Join

-- Right join
select p.id, title, name from posts as p
right join users as u on p.user_id = u.id;

select * from posts as p
right join users as u on p.user_id = u.id; -- right outer join --> deta pari


-- Full Join
select * from posts as p
full join users as u on p.user_id = u.id;

select p.id, title, u.id, name from posts as p
full join users as u on p.user_id = u.id; -- full outer join --> deta pari



-- 15-12: All Joins Overview (Cross & Natural Too)

-- 2 ta table e d_id colum same ace
create table if not exists departments(
  d_id int,
  d_name varchar(50)
);

create table if not exists employeess(
  e_id serial primary key,
  e_name varchar(50),
  d_id int
);

insert into employeess(e_name, d_id) values
('Johan', 101),
('Nodi', 102);

insert into departments(d_id, d_name) values
(101, 'HR'),
(102, 'Marketing');

select * from employeess;
select * from departments;

-- Cross join
select * from employeess
cross join departments;


-- Natural join
select * from employeess
natural join departments;
