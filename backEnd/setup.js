const Database = require('better-sqlite3');
const fs = require('fs');
const schema = fs.readFileSync('../db/schema.sql', 'utf8');
const db = new Database('../db/accounts.db');
db.exec(schema);
console.log("database (accounts) created successfully");
db.close();