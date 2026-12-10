import type { NextFunction, Request, Response } from "express";
import Jwt, { type JwtPayload } from 'jsonwebtoken';
import config from "../config";
import { pool } from "../db";
import { userRouter } from "../modules/user/user.route";


const auth = async (req: Request, res: Response, next: NextFunction) => {
    // check if the token exsist
    // verify token
    // check if the user exists
    // if the user status active
    // console.log("this is protected route");

    const token = req.headers.authorization;
    if (!token) {
        res.status(401).json({
            success: false,
            message: "Unauthorixed access!",
        })
    }

    const decode = Jwt.verify(token as string, config.jwt_secrate) as JwtPayload;
    // console.log(decode);

    const user_result = await pool.query(`
        SELECT * FROM users 
        WHERE email=$1
    `, [decode.email]);

    if(!user_result.rowCount){
        return res.status(404).json({
            success: false,
            message: "User Not found!",
        })
    };

    if(!user_result.rows[0].is_active){
        return res.status(403).json({
            success: false,
            message: "Forbidden!",
        })
    }

    req.user = decode;
    // console.log(req)

    next();
}

export default auth;