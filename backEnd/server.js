const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const { error } = require('node:console');
const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());
const db = new Database('../db/accounts.db');

// to add new account to the db
app.post('/api/accounts/signup', (req, res) => {
    let number = 111;
    const {name, email, password} = req.body;
    let registered_at = new Date().toISOString();
    try{
        db.prepare('INSERT INTO accounts (name, email, password, registered_at, number) VALUES (?, ?, ?, ?, ?)').run(name, email, password, registered_at, number);
        res.status(200).json({
            success: true,
            message: "you've registred"
        });
    }
    catch(err){
        res.status(500).json({
            success: false,
            message: "there is something wrong"
        });
    }
});

// to get all the accounts
app.get('/api/accounts', (req, res) =>{
    try{
        const accounts = db.prepare('SELECT * FROM accounts').all();
        res.status(200).json({
            success: true,
            accounts: accounts
        });
    }catch(err){
        res.status(500).json({
            accounts: false,
            message: "faild to get the accounts",
            error: err.message
        });
    }
});








app.listen(PORT, () => { // to open the server (very important), should be the last func in the code
    console.log(`server running on http://localhost:${PORT}`);
});

// TODO: counter for the registrations