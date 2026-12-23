// meny to meny relationship

CREATE TABLE student(
    student_id INT PRIMARY KEY,
    name VARCHAR(255)
)

CREATE TABLE courses(
    course_id VARCHAR(155) PRIMARY KEY,
    course_name: VARCHAR(255)
)

CREATE TABLE enrollment(
    student_id INT REFERENCES student(student_id),
    course_id VARCHAR(255) REFERENCES courses(course_id),
    PRIMARY KEY (student_id, course_id)
)