import bcrypt from "bcryptjs";
import { pool } from "../../db";
import type { IUser } from "./user.interface";


const createUserIntoDB = async (payload: IUser) => {
    const { name, email, password, age } = payload;

    if (!password) {
        throw new Error("Password is required");
    }
    const hashPassword = await bcrypt.hash(password, 10)

    const result = await pool.query(`
        INSERT INTO users (name, email, password, age)
        VALUES($1, $2, $3, $4) RETURNING *
    `, [name, email, hashPassword, age]);

    delete result.rows[0].password;
    return result;
}

const getAllUsersFromDB = async () => {
    const result = await pool.query(`
        SELECT * FROM users 
    `);

    return result.rows.map(({ password, ...restUser }) => restUser);
}

const getSinglrUserFromDB = async (id: string) => {
    const result = await pool.query(`
        SELECT * FROM users
        WHERE id=$1
    `, [id]);

    delete result.rows[0].password;
    return result;
}

const updateUserFromDB = async (payload: IUser, id: string) => {
    const { name, password, age, is_active } = payload;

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

    delete result.rows[0].password;
    return result;
}

const deleteUserFromDB = async (id: string) => {
    const result = await pool.query(`
        DELETE FROM users
        WHERE id=$1 RETURNING *
    `, [id]);

    delete result.rows[0].password;
    return result;
}

export const userServices = {
    getAllUsersFromDB,
    createUserIntoDB,
    getSinglrUserFromDB,
    updateUserFromDB,
    deleteUserFromDB
}