import express, { type Request, type Response } from 'express';
import { escape } from 'node:querystring';
import { Pool } from 'pg';

// const app : Application = express();
const app = express();
const port = 5000;

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

const pool = new Pool({
    connectionString: "postgresql://neondb_owner:npg_jyNeRM82IzDb@ep-gentle-surf-bi65nqj7-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=false&channel_binding=require"
});
// console.log(pool)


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

        console.log("Database connected")
    } catch (error) {
        console.log(error)
    }
}
initDB();


app.get("/", (req: Request, res: Response) => {
    // console.log(req)
    // res.send("Hello Khadiza!!!")

    res.status(200).json({
        success: true,
        massage: "This is root route",
        author: "Khadiza"
    })
})

// app.post("/", (req: Request, res: Response) => {
//     // console.log(req.body)
//     // const body = req.body;
//     const { name, age, password } = req.body;
//     // console.log(password)

//     res.status(200).json({
//         success: true,
//         message: "This is a test api",
//         data: { name, age }
//     })
// })

//* Creating our first User with POST method

app.post("/api/v1/users", async (req: Request, res: Response) => {
    try {
        const { name, email, password, age } = req.body;

        const result = await pool.query(`
            INSERT INTO users (name, email, password, age) VALUES 
            ($1, $2, $3, $4) RETURNING *
        `, [name, email, password, age])
        // console.log(result)

        res.status(201).json({
            success: true,
            message: "User created..!",
            data: result.rows[0]
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            massage: "Internal server error",
            error: error
        })
    }
})

//* Getting All Users and Single user with params

app.get("/api/v1/users", async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`
            SELECT * FROM users
        `)

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User Not Found",
            });
        } else {
            res.status(200).json({
                success: true,
                message: "Users Retrived successfully",
                data: result.rows,
            });
        }
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        })
    }
})

app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
            SELECT * FROM users WHERE id=$1
        `, [id]);

        // console.log(result)

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User Not Found",
            });
        } else {
            res.status(200).json({
                success: true,
                message: "User Retrive successfuly",
                data: result.rows[0],
            });
        }

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        })
    }
});

//* Update User with the PUT method
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, password, age, is_active } = req.body;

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

        // console.log(result)

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User Not Found",
            });
        } else {
            res.status(200).json({
                success: true,
                message: "User updated successfuly",
                data: result.rows[0],
            });
        }
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        })
    }
});

//* Delete User with Delete Method
app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
            DELETE FROM users
            WHERE id=$1
        `, [id])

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
        // console.log(result)

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        })
    }
});

app.listen(port, () => {
    console.log(`Server is running ${port}`)
})