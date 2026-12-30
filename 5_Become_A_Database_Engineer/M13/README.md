# Module 13: PostgreSQL Database & Table Operations

This module covers PostgreSQL database operations, table creation, data types, constraints, and basic data manipulation through practical SQL exercises.

## Topics Covered

### 1. Database Operations
- Creating a Database
- Setting UTF8 Encoding
- Dropping a Database
- Using `DROP DATABASE IF EXISTS`
- Understanding the currently connected database restriction

### 2. Table Creation
- Creating Tables using `CREATE TABLE`
- Using `CREATE TABLE IF NOT EXISTS`
- Understanding table structure
- Creating Products Table
- Creating Employees Table
- Creating Peoples Table

### 3. PostgreSQL Data Types
- `SERIAL`
- `INTEGER`
- `SMALLINT`
- `VARCHAR`
- `TEXT`
- `BOOLEAN`
- `UUID`
- `DATE`
- `TIMESTAMPTZ`

### 4. Constraints
- `PRIMARY KEY`
- `FOREIGN KEY`
- `NOT NULL`
- `UNIQUE`
- `CHECK`
- `DEFAULT`

### 5. Primary Key
- Single-column Primary Key
- Composite Primary Key
- Understanding Primary Key uniqueness
- Primary Key automatically prevents NULL values

### 6. UNIQUE Constraint
- Single-column UNIQUE Constraint
- Composite UNIQUE Constraint
- Difference between Single-column and Composite UNIQUE
- Preventing duplicate combinations of values

### 7. CHECK Constraint
- Validating values using CHECK
- Applying conditions to a single column
- Applying conditions to multiple columns

### 8. Default Values
- Setting default values using `DEFAULT`
- Using `DEFAULT TRUE`
- Using `DEFAULT 0`
- Using `DEFAULT NOW()`
- Using `DEFAULT gen_random_uuid()`

### 9. Data Manipulation
- Inserting Data using `INSERT INTO`
- Retrieving Data using `SELECT`
- Understanding SQL comments (`--`)
- Executing multiple SQL statements

## Practice Tables

1. **Products** – Practiced SERIAL, PRIMARY KEY, NOT NULL, DEFAULT, and BOOLEAN.
2. **Employees** – Practiced UUID, UNIQUE, TEXT, DATE, and TIMESTAMPTZ.
3. **Peoples** – Practiced Composite Primary Key, Composite UNIQUE, and CHECK constraints.

## Tools & Technologies

- PostgreSQL
- Beekeeper Studio
- Visual Studio Code
- Git & GitHub

## Learning Goal

To understand PostgreSQL database operations, table creation, data types, and constraints through hands-on SQL practice.

---

**Status:** In Progress

**Module:** 13

**Database:** PostgreSQL