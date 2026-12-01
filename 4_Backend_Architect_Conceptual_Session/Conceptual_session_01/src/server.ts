import http, { IncomingMessage, ServerResponse } from "node:http"
import fs from "node:fs/promises"
import path, { resolve } from "node:path"
import { rejects } from "node:assert";

interface Book {
    id: number,
    title: string,
    author: string,
    price: number
}

const DB_PATH = path.join(process.cwd(), "books.json")
function getRequestBody(req: IncomingMessage) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", (chunk: Buffer) => {
            body += chunk.toString();
        });

        req.on("end", () => {
            // console.log(req, body)

            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (error: any) {
                reject(new Error("Invalid payload"));
            }
        })


    })
}

async function readBooks() {
    const data = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(data);
}

const server = http.createServer(async (req: IncomingMessage, res: ServerResponse) => {

    const data = await readBooks();

    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "content-type": "application/json" })
        res.end(JSON.stringify({ message: "This is root route" }))
    }


    // GET BOOK
    if (req.method === "GET" && req.url === "/books") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({
            success: true,
            message: "This is books route",
            data: data,
        }))
    }


    // CREATE BOOK
    if (req.method === "POST" && req.url === "/books") {
        const body = await getRequestBody(req) as Book;
        const books = await readBooks();

        books.push({
            id: Date.now(),
            title: body.title,
            authore: body.author,
            price: body.price
        });

        await fs.writeFile(DB_PATH, JSON.stringify(books, null, 2), "utf-8");
        res.writeHead(201, { "content-type": "application/json" });
        res.end(JSON.stringify({
            success: true,
            message: "Book create sucessfully",
            data: body,
        }))
        // console.log(body)
    }


    // UPDATE BOOK
    if (req.method === "PATCH" && req.url?.startsWith("/books/")) {
        const id = Number(req.url?.split("/")[2]);
        const body = await getRequestBody(req) as Partial<Book>;
        const books = await readBooks() as Book[];

        const index = books.findIndex(book => book.id === id);
        const existingBook = books[index];

        if (!existingBook) {
            return res.end(JSON.stringify({
                message: "Book not found"
            }))
        }

        const updatedBook = {
            id: existingBook.id,
            title: body.title ?? existingBook.title,
            author: body.author ?? existingBook.author,
            price: body.price ?? existingBook.price,
        };

        books[index] = updatedBook;
        await fs.writeFile(DB_PATH, JSON.stringify(books, null, 2), "utf-8");

        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({
            success: true,
            message: "Book updated sucessfully",
            data: updatedBook,
        }))
    }


    // DELETE BOOK
    if (req.method === "DELETE" && req.url?.startsWith("/books/")) {
        const id = Number(req.url?.split("/")[2]);
        const books = await readBooks() as Book[];

        const filteredBooks = books.filter((book) => book.id !== id);
        await fs.writeFile(DB_PATH, JSON.stringify(filteredBooks, null, 2), "utf-8");

        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({
            success: true,
            message: "Book Deleted sucessfully",
            data: filteredBooks,
        }))
    }

})


server.listen(5000, () => {
    console.log("server is running on port 5000")
})