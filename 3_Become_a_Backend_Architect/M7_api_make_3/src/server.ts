import { REFUSED } from "dns";
import express, { type Application, type Request, type Response } from "express";
import { Pool, Result } from "pg";
import config from "./config";

const app: Application = express();
const port = 5000;
app.use(express.json());

const pool = new Pool({
    connectionString: config.connection_string
});

const initDB = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
                id SERIAL PRIMARY KEY,
                name VARCHAR(255),
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                age INT,
                is_active BOOLEAN DEFAULT true,

                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
            );
        `);
        console.log("database connected!")
    } catch (error) {
        console.log(error);
    }
}
initDB();

app.get("/", (req: Request, res: Response) => {
    res.send("This is root route")
})

// FETCH ALL USERS DATA
app.get("/api/v1/users", async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`
            SELECT * FROM users 
        `)
        if (!result.rowCount) {
            return res.status(404).json({
                success: false,
                message: "User Not Found",
            })
        }

        res.status(200).json({
            success: true,
            message: "This is Users route",
            data: result.rows
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        })
    }
});

// CREATE USER ID
app.post("/api/v1/users", async (req: Request, res: Response) => {
    try {
        // console.log(req.body)
        const { id, name, email, password, age } = req.body;
        const result = await pool.query(`
            INSERT INTO users(name, email, password, age) 
            VALUES($1, $2, $3, $4) RETURNING *
        `, [name, email, password, age]);

        // console.log(result)

        res.status(201).json({
            success: true,
            message: "User created Successfuly",
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            status: false,
            message: error?.message,
            error: error
        })
    }
});

// FETCH SINGLE USER
app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
            SELECT * FROM users WHERE id=$1
        `, [id]);

        if (!result.rowCount) {
            return res.status(404).json({
                success: false,
                message: "User Not Found",
            })
        }

        // console.log(result);
        res.status(200).json({
            success: true,
            message: "User Fetch successfully",
            data: result.rows[0]
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        });
    }
});

// UPDATE USER
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, email, password, is_active } = req.body;
        const result = await pool.query(`
            UPDATE users
            SET
            name = COALESCE($1, name),
            email = COALESCE($2, email),
            password = COALESCE($3, password),
            is_active = COALESCE($4, is_active),
            updated_at = NOW()

            WHERE id=$5 RETURNING *
        `, [name ?? null, email ?? null, password ?? null, is_active ?? null, id]);

        if (!result.rowCount) {
            return res.status(404).json({
                success: false,
                message: "User Not Found",
                data: result.rows[0]
            })
        }

        res.status(200).json({
            success: true,
            message: "User data updated successful",
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        })
    }
});

// DELETE USER
app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
            DELETE FROM users WHERE id=$1 RETURNING *
        `, [id]);

        if (!result.rowCount) {
            return res.status(404).json({
                success: false,
                message: "User Not Found",
            })
        }

        res.status(200).json({
            success: true,
            message: "User Deleted successfully!",
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        });
    }
})

app.listen(config.port, () => {
    console.log(`server is running port ${config.port}`)
});