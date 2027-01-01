-- PRACTICE QUESTIONS
-- 1. Display all students and their phone numbers. If the phone number is NULL, show 'Not Provided' using COALESCE

select concat(first_name, ' ', last_name) as "Full Name", 
  coalesce(phone, 'Not Provided') as "Phone Number"
  from students;


-- 2. Show all courses ordered by price (highest to lowest) and limit the result to 5 courses.

select * from courses
order by price desc limit 5;


-- 3. Display courses for page 2, assuming 3 courses per page, using LIMIT and OFFSET.

select * from courses 
  limit 3 offset 3*1;


-- 4. Update the price of all courses in the Programming category by increasing it 10%

update courses set price = price * 1.10
where category = 'Programming';


-- 5. Delete all enrollment records where progress_percentage is NULL.

select enrollment_id, course_id, student_id, progress_percentage
delete from enrollments 
where progress_percentage is null;


-- 6. Find the total paid amount per course category using GROUP BY.

select category, sum(paid_amount) from enrollments as e
join courses as c on e.course_id = c.course_id
group by category



-- 7. Show course categories where the average course price is greater than 60 using HAVING.

select category, avg(price) from courses
group by category
having avg(price) > 60;


-- 8. Count how many students are enrolled in each course.

select course_id, count(*) as total_enrolled from enrollments
group by course_id
order by course_id asc


-- 9. Explain what happens if you try to insert an enrollment with a student_id that does not exist in the students table.
-- Ans: Insert fail hobe — foreign key constraint violation error dibe. Data insert hobe na.


-- 10. Display student full name, course title, and paid amount using an INNER JOIN.

select concat(first_name, ' ', last_name) as "Full Name",
  course_title as "Course Title",
  paid_amount as "Paid Amount"
  from enrollments
inner join courses on enrollments.course_id = courses.course_id
inner join students on enrollments.student_id = students.student_id


-- 11. Display all students and their enrolled courses. Include students who have not enrolled in any course using a LEFT JOIN.

select concat(first_name, ' ', last_name) as full_name,
  course_title
  from students as s
left join enrollments as e on s.student_id = e.student_id
left join courses as c on e.course_id = c.course_id
order by full_name asc;



-- 12. Display all courses and their enrolled students. Include courses that have no enrollments using a RIGHT JOIN.

select concat(first_name, ' ', last_name) as full_name,
  course_title
  from enrollments as e
left join students as s on e.student_id = s.student_id
right join courses as c on e.course_id = c.course_id;



-- 23. Display all students and all courses, even if there is no matching enrollment, using a FULL JOIN.

select concat(first_name, ' ', last_name) as full_name,
  course_title
  from enrollments as e
full join students as s on e.student_id = s.student_id
full join courses as c on e.course_id = c.course_id;



-- 24. Show the number of enrollments per year based on enrollment_date.

select extract(year from enrollment_date) as enrollment_year,
  count(*) as total_enrollments
  from enrollments
group by extract(year from enrollment_date)
order by enrollment_year asc;



-- 25. Find the average progress percentage per course, ignoring NULL values.

select course_id, 
  count(*) as course, 
  round(avg(progress_percentage), 2) as avg_progress 
  from enrollments
group by course_id
having avg(progress_percentage) is not null
order by course_id asc;

