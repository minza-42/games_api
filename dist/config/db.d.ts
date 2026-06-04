import "dotenv/config";
import mysql from "mysql2/promise";
declare const db: mysql.Pool;
export declare const connectToDatabase: () => Promise<void>;
export default db;
