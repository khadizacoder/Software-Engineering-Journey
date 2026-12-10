import { errorMonitor } from "events";
import { pool } from "../../db";
import type { IUserLoginAuth } from "./auth.interface";
import bcrypt from "bcryptjs";
import Jwt from "jsonwebtoken";
import config from "../../config";

const loginUserIntoDB = async(payload : IUserLoginAuth)=> {
    // check if the user exist              -> Done
    // check if the password match          -> Done
    // check if the user status             -> Done
    // if pass all then genatere jwt token  -> Done

    const {email, password} = payload;

    const result = await pool.query(`
        SELECT * FROM users WHERE email=$1
    `, [email]);
    
    // console.log(user.rows[0])
    if(!result.rowCount)
        throw new Error("Invalid credentials!")
    
    const user = result.rows[0];
    const matchPassword = await bcrypt.compare(password, user.password);

    if(!matchPassword)
        throw new Error("Invalid credentials!");

    if(!user.is_active)
        throw new Error("Your account has been blocked!")

    const jwtPayload = {
        id: user.id,
        name: user.name,
        email: user.email,
        is_active : user.is_active
    }
    const accessToken = Jwt.sign(jwtPayload,
        // genarate secrate
        config.jwt_secrate as string, 
        {expiresIn : "1d"}
    );

    delete user.password;
    return {accessToken, user};
}

export const authService = {
    loginUserIntoDB,
}