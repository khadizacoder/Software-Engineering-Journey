import express, { type Request, type Response } from "express"
import { isatty } from "node:tty";
import { Pool } from "pg";
import config from "./config";

const app = express();
// const port = 5000;

app.use(express.json());

// neon database
const pool = new Pool({
    connectionString: config.connection_string
})

// get home page
app.get("/", (req: Request, res: Response) => {
    try {
        res.status(200).json({
            success: true,
            message: "This is root route",
            author: "Khadiza",
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
});


// database create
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
        console.log("Database connected");
    } catch (error: any) {
        console.log(error)
    }
}
initDB();


// Creating our first User with POST method
app.post("/api/v1/users", async (req: Request, res: Response) => {
    try {
        const { name, email, password, age } = req.body;

        const result = await pool.query(`
            INSERT INTO users (name, email, password, age) 
            VALUES ($1, $2, $3, $4) RETURNING *
        `, [name, email, password, age]);

        res.status(201).json({
            success: true,
            message: "User created sussful",
            data: result.rows[0],
        });

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
})

// Getting All Users
app.get("/api/v1/users", async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`
            SELECT * FROM users
        `)

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User not found",
            })
        }
        else {
            res.status(200).json({
                success: true,
                message: "Users Retrived successfully",
                data: result.rows
            });
        }
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
})

// Getting Single user
app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
            SELECT * FROM users WHERE id=$1
        `, [id]);

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User not found",
            })
        }
        else {
            res.status(200).json({
                success: true,
                message: "User Retrived successfully",
                data: result.rows[0]
            });
        }

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
})

//* Update User with the PUT method
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, email, password, age, is_active } = req.body;

        const result = await pool.query(`
            UPDATE users
            SET
            name = COALESCE($1, name),
            email = COALESCE($2, email),
            password = COALESCE($3, password),
            age = COALESCE($4,  age),
            is_active = COALESCE($5, is_active),
            updated_at = NOW()
            WHERE id=$6 RETURNING *
        `, [name ?? null, email ?? null, password ?? null, age ?? null, is_active ?? null, id]);

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User not found",
            })
        }
        else {
            res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: result.rows[0]
            });
        }

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
})

//* Delete User with Delete Method
app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
            DELETE FROM users WHERE id=$1
        `, [id]);

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User Not Found",
            });
        } else {
            res.status(200).json({
                success: true,
                message: "User deleted sussessfully",
            });
        }

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
})


app.listen(config.port, () => {
    console.log(`server is running port ${config.port}`)
})