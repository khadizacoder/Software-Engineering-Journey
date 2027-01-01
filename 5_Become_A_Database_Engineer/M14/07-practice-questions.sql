-- PRACTICE QUESTIONS

-- alter table employees add column title text;
-- insert into employees(name, department, salary, hire_date, title) values
--   ('khadiza', 'HR', 60000, '2023-03-12', 'She is HR manager'),
--   ('Habiba', 'Sales', 65000, '2023-07-12', 'She is Sales manager');

-- Display all books with their titles and prices, ordered by price (lowest to highest)
select title, price from books
order by price asc;

-- Find all distinct countries where customers are from
select distinct country from customers;

-- Find all books whose titles start with "The"
select * from books 
where title like 'The%';

-- Change the column name first_name to customer_first_name in the customers table
alter table customers rename column customer_first_name to first_name;

-- Find all books in the Fantasy genre
select * from books
where genre = 'Fantasy';

-- Count the total number of orders in the database
select count(*) from orders;

-- Find the average price of books by genre, but only show genres with an average price greater than $14
select distinct genre, avg(price) from books
group by genre
having avg(price) > 14;

-- Find all customers whose email addresses end with .com and are from either USA or UK
select * from customers
where email like '%.com' and country in ('UK', 'USA');

-- Display all customers with their full name in uppercase (concatenated first and last name),
-- original email, and city in lowercase.
-- Only show customers from USA or UK
select upper(concat(first_name, ' ', last_name)) as "Full Name",
  email as "Email",
  lower(city) as "City"
  from customers where country in ('UK', 'USA');

-- Find the total revenue, average order amount, maximum order amount, and minimum order amount from all orders placed in June 2023.
select sum(total_amount) as "total revenue",
  avg(total_amount) as "average order amount",
  min(total_amount) as "minimum order amount",
  max(total_amount) as "maximum order amount"
  from orders where order_date >= '2023-06-01' and order_date <= '2023-06-30';

