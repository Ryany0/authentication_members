const { Pool } = require("pg");
require("dotenv").config();

module.exports = new Pool({
    host: "localhost",
    user: String(process.env.POSTGRES_USER),
    database: String(process.env.POSTGRES_DB),
    password: String(process.env.POSTGRES_PASSWORD),
    port: 5432
});