import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({
    path: path.join(process.cwd(), '.env')
});

const config = {
    port: process.env.PORT,
    connection_string: process.env.DATABASE_URL,
    jwt_secrate : process.env.JWT_SECRATE as string,
}

export default config;
