import type { Application, Request, Response } from "express";
import express from "express"
import { Pool } from "pg";

const app: Application = express();
const port = 3000;
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

const pool = new Pool({
    connectionString: "postgresql://neondb_owner:npg_l8sFhkV9Dbxw@ep-bitter-heart-be80z2h3-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=false&channel_binding=require"
})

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
            )
        `);
        console.log("database connected")
    } catch (error: any) {
        console.log(error);
    }
}


app.get("/", async (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "This is home page",
        authore: "KhadizaCoder"
    })
});

app.post("/api/v1/users", async (req: Request, res: Response) => {
    // console.log(req.body)
    try {
        const { name, email, password, age } = req.body;
        const result = await pool.query(`
        INSERT INTO users (name, email, password, age) 
        VALUES ($1, $2, $3, $4) RETURNING *
    `, [name, email, password, age])

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: result.rows[0],
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            error: error
        });
    }

});

app.get("/api/v1/users", async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`
            SELECT * FROM users
        `,)
        // console.log(result)
        const user = result.rows.map(({password, ...rest}) => rest)

        if (!result.rowCount) {
            return res.status(404).json({
                success: false,
                message: "User not found",
                data: user
            });
        }

        res.status(200).json({
            success: true,
            message: "Get all users",
            data: user,
        });
    } catch (error: any) {
         // res.status(500).json({
        //     success: false,
        //     message: error.message,
        //     error : error
        // });

        console.error("[GET /api/v1/users] Error : ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

app.get("/api/v1/users/:id", async(req: Request, res: Response) => {
    try {
        const {id} = req.params;
        // console.log(id)

        const result = await pool.query(`
            SELECT * FROM users
            WHERE id=$1
        `, [id]);
        const user = result.rows.map(({password, ...rest}) => rest);

        if(!result.rowCount){
            return res.status(404).json({
                success: false,
                message: "User Not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "User resived successfully",
            data : user[0],
        })
    } catch (error: any) {
        console.log("[GET /api/v1/users/:id] Error : ", error);
        res.status(500).json({
            success: false,
            massage: "Internal server error",
        })
    }
})

app.listen(port, () => {
    initDB();
    console.log(`server is running port ${port}`)
})