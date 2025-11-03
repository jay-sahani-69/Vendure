import app from "./app.js";
import dotenv from 'dotenv';
import { connectMongoDB } from "./config/db.js";


dotenv.config({path: 'backend/config/config.env'});

connectMongoDB();

process.on('uncaughtException', (err) => {
    console.log(`ERROR : ${err.message}`);
    console.log(`Sever is sutting down due to uncaught exception.`);
    process.exit(1);
})

const port = process.env.PORT || 3000;
const server = app.listen(port,() => {
    console.log(`visit http://localhost:${port}`);    
})

process.on('unhandledRejection', (err) => {
    console.log("ERROR: ",err.message);
    console.log("Sever is sutting down due to unhandled promice rejection.");
    server.close(() => {
        process.exit(1);
    })
})