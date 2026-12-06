import type { Request, Response } from "express";
import { userServices } from "./user.service";
import { pool } from "../../db";


const createUser = async (req: Request, res: Response) => {
    try {
        const result = await userServices.createUserIntoDB(req.body);

        res.status(200).json({
            success: true,
            message: "User created sussfull",
            data: result.rows[0],
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        })
    }
};

const getAllUser = async (req: Request, res: Response) => {
    try {
        const result = await userServices.getAllUsersFromDB();

        res.status(200).json({
            success: true,
            message: "User retrived successfully",
            data: result
        });

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        })
    }
};

const getSingleUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await userServices.getSinglrUserFromDB(id as string);

        if (!result.rowCount) {
            return res.status(404).json({
                success: true,
                message: "User Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "User retrived successfully",
            data: result.rows
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        });
    }
};

const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await userServices.updateUserFromDB(req.body, id as string);

        if (!result.rowCount) {
            return res.status(404).json({
                success: true,
                message: "Not Updated",
            });
        }

        res.status(200).json({
            success: true,
            message: "User Updated successfully",
            data: result.rows[0]
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        });
    }
};

const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await userServices.deleteUserFromDB(id as string);

        if (!result.rowCount) {
            return res.status(404).json({
                success: true,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "User Deleted successfully",
            data: result.rows[0]
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        });
    }
};


export const userController = {
    getAllUser,
    createUser,
    getSingleUser,
    updateUser,
    deleteUser
}