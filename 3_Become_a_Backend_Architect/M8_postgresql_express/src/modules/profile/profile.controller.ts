import type { Request, Response } from "express";
import { profileServices } from "./profile.service";


const createProfile = async (req: Request, res: Response) => {
    try {
        const result = await profileServices.createProfileFromDB(req.body);

        res.status(201).json({
            success: true,
            message: "Profile create successfully",
            data: result.rows[0],
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        });
    }
};

const getAllUsers = async (req: Request, res: Response) => {
    try {
        const result = await profileServices.getAllUsersFromDB();

        res.status(201).json({
            success: true,
            message: "All User Profile recived successfully",
            data: result.rows,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        });
    }
};

const getSingleUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await profileServices.getSingleUserFromDB(id as string);
        if (!result.rowCount) {
            return res.status(404).json({
                success: true,
                message: "User profile Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Single User profile retrived successfully",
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

const updateUserProfle = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await profileServices.updateUserProfuleFromDB(req.body, id as string);

        if (!result.rowCount) {
            return res.status(404).json({
                success: true,
                message: "User profile Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "profile updated successfully",
            data: result.rows[0],
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        });
    }
};

const deleteUserProfile = async(req: Request, res: Response)=> {
    try {
        const {id} = req.params;
        const result = await profileServices.deleteUserProfileFromDB(id as string);

         if (!result.rowCount) {
            return res.status(404).json({
                success: true,
                message: "User profile Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "profile Deleted successfully",
            data: result.rows[0],
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        });
    }
}


export const profileController = {
    createProfile,
    getAllUsers,
    getSingleUser,
    updateUserProfle,
    deleteUserProfile
}