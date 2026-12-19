import bcrypt from "bcryptjs";
import { pool } from "../../db";
import type { IUser } from "./users.interface";
import { isatty } from "node:tty";


const createUserIntoDB = async (payload : IUser) => {
    const {name, email, password, age} = payload;
    const hashPassword = await bcrypt.hash(password as string, 10);

    const result = await pool.query(`
        INSERT INTO users(name, email, password, age)
        VALUES ($1, $2, $3, $4) RETURNING *
    `, [name, email, hashPassword, age]);

    delete result.rows[0].password;
    return result;
};

const getAllUsersFromDB = async () => {
    const result = await pool.query(`
        SELECT * FROM users
    `)

    const users = result.rows.map(({password, ...rest}) => rest);
    return users
};

const getSingleUserFromDB = async (id: Number) => {
    const result = await pool.query(`
        SELECT * FROM users WHERE id=$1
    `,[id]);

    if(result.rows[0])
        delete result.rows[0].password;

    return result;
};

const updateUserFromDB = async (id: Number, payload : IUser) => {
    const {name, password,age, is_active} = payload;
    const result = await pool.query(`
        UPDATE users
        SET
        name = COALESCE($1, name),
        password = COALESCE($2, password),
        age = COALESCE($3, age),
        is_active = COALESCE($4, is_active),
        updated_at = NOW()
        WHERE id=$5 RETURNING *
    `, [name ?? null, password ?? null, age ?? null, is_active ?? null, id]);

    if(result.rowCount){
        delete result.rows[0].password
    }
    return result;
};

const deleteUserFromDB = async (id: Number) => {
    const result = await pool.query(`
        DELETE FROM users WHERE id=$1
    `, [id]);
    return result;
} 

export const userService = {
    createUserIntoDB,
    getAllUsersFromDB,
    getSingleUserFromDB,
    updateUserFromDB,
    deleteUserFromDB
}