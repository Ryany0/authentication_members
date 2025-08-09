const { Client } = require("pg");
require("dotenv").config()


const createTables = `

    CREATE TABLE IF NOT EXISTS memberships(
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    type VARCHAR(40) UNIQUE NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(40) NOT NULL,
    last_name VARCHAR(40) NOT NULL,
    password VARCHAR(255) NOT NULL,
    members_id INTEGER REFERENCES memberships(id),
    salt VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS messages(
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    user_id INTEGER REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    time TIMESTAMP NOT NULL,
    text VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_messages(
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    user_id INTEGER REFERENCES users(id),
    message_id INTEGER REFERENCES messages(id)
    ); 
`;

const createData = `
    INSERT INTO memberships(type)
    VALUES
        ('Basic'),
        ('Premium'),
        ('Admin');
`;


async function main() {
    console.log("Creating db.", `postgresql://${process.env.POSTGRES_USER}:${process.env.POSTGRES_PASSOWRD}@localhost:5432/${process.env.POSTGRES_DB}`);
    const client = new Client({
        connectionString: `postgresql://${process.env.POSTGRES_USER}:${process.env.POSTGRES_PASSWORD}@localhost:5432/${process.env.POSTGRES_DB}`,
    });
    await client.connect();
    await client.query(createTables);
    //await client.query(createData);
    await client.end();
    console.log("done.");
};

main();