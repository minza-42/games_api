import "dotenv/config";
import mysql from "mysql2/promise";
const db = mysql.createPool({
    host: process.env.DB_HOST || "",
    user: process.env.DB_USER || "",
    database: process.env.DB_NAME || "",
    password: process.env.DB_PASSWORD || "",
    port: parseInt(process.env.DB_PORT || "3306")
});
export const connectToDatabase = async () => {
    try {
        const conn = await db.getConnection();
        conn.release();
        console.log("Connected to DB");
    }
    catch (error) {
        console.log("Error connecting to DB:", error);
    }
};
export default db;
