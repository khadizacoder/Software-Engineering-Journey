import type { Request, Response } from "express";
import { userService } from './users.service';
import { pool } from "../../db";


const createUser = async (req: Request, res: Response) => {
    try {
        const result = await userService.createUserIntoDB(req.body);
        res.status(200).json({
            success: true,
            message: "User created successful",
            data: result.rows[0],
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
};

const getAllUsers = async (req: Request, res: Response) => {
    try {
        const result = await userService.getAllUsersFromDB();
        res.status(200).json({
            success: true,
            message: "Users fetched successful",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}

const getSingleUser = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id)
        const result = await userService.getSingleUserFromDB(id);

        if (!result.rowCount) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }
        console.log(id)
        res.status(200).json({
            success: true,
            message: "Single user fetched successfully",
            data: result.rows[0],
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
};

const updateUsers = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const result = await userService.updateUserFromDB(id, req.body);

        if (!result.rowCount) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }
        console.log(id)
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: result.rows[0],
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}

const deleteUser = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const result = await userService.deleteUserFromDB(id);

        if (!result.rowCount) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }
        console.log(id)
        res.status(200).json({
            success: true,
            message: "User Deleted successfully",
            data: result.rows[0],
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}

export const userController = {
    createUser,
    getAllUsers,
    getSingleUser,
    updateUsers,
    deleteUser
}