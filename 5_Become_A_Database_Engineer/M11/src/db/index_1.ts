// one to meny relationship

CREATE TABLE dep(
    dep_id INT PRIMARY KEY,
    dep_ name VARCHAR(100)
)

CREATE TABLE students(
    student_id INT PRIMARY KEY,
    name VARCHAR(200),
    dep_id INT REFERENCES dep(dep_id)
)
