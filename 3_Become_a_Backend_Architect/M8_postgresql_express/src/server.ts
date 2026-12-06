import app from "./app";
import config from "./config";
import { initDB } from "./db";

const { port } = config

const main = async () => {
    // age detabase ready hobe
    await initDB();

    // detabase thik thakle tarpor server cholbe
    app.listen(port, () => {
        console.log(`The express server is running on the port ${port}`)
    });
}

main();