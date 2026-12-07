import type { NextFunction, Request, Response } from "express";
import fs from "fs";


const logger = async (req : Request, res : Response, next : NextFunction) => {
    const time = new Date().toISOString();
    const log = `Method: ${req.method} | URL: ${req.url} | Time: ${time} \n`
    
    fs.appendFile("logger.txt", log, (err) => {
        if(err)
            console.log(`Logger error : ${err}`)
    })
    next();
}

export default logger;