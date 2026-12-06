import { pool } from "../../db";
import type { IProfile } from "./user.interface";


const createProfileFromDB = async(payload : IProfile) => {
    const {user_id, bio, address, phone, gender} = payload;

    const result = await pool.query(`
        INSERT INTO  profiles (user_id, bio, address, phone, gender)
        VALUES ($1, $2, $3, $4, $5) RETURNING *
    `, [user_id, bio, address, phone, gender]);
    return result;
}

const getAllUsersFromDB = async() => {
    const result = await pool.query(`
        SELECT * FROM profiles
    `);
    return result;
}

const getSingleUserFromDB = async (id : string) => {
    const result = await pool.query(`
        SELECT * FROM profiles
        WHERE id=$1
    `, [id]);
    return result;
}

const updateUserProfuleFromDB = async (payload : any, id : string) => {
    const {bio, address, phone} = payload;
    const result = await pool.query(`
        UPDATE profiles
        SET
        bio = COALESCE($1, bio),
        address = COALESCE($2, address),
        phone = COALESCE($3, phone),
        updated_at = NOW()
        WHERE id=$4 RETURNING *
    `, [bio ?? null, address ?? null, phone ?? null, id]);
    return result;
};

const deleteUserProfileFromDB = async (id : string) =>{
    const result = await pool.query(`
        DELETE FROM profiles
        WHERE id=$1 RETURNING *
    `, [id]);
    return result;
}

export const profileServices = {
    createProfileFromDB,
    getAllUsersFromDB,
    getSingleUserFromDB,
    updateUserProfuleFromDB,
    deleteUserProfileFromDB
}