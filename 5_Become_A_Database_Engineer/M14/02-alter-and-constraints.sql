-- 14-2: ALTER Default Values & Column Constraints

-- Set default Value
alter table employee alter column email set default('test@gmail.com');

insert into employee(user_name, age) values ('khadiza', 22);


-- Remove default Value
alter table employee insert column email drop default;


-- Add constraint(table level constraint)
alter table employee add constraint unique_employe_email unique(email);


-- Drop constraint(table level constraint)
alter table employee drop constraint unique_employe_email;


alter table employee add constraint pk_employe_id primary key(id);
alter table employe drop constraint pk_employe_id;