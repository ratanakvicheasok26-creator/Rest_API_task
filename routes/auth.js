const express = require('express');
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const db = require('../db')
const requireAuth = require('../middleware/auth')

const router = express.Router()

//Helper
function createToken(user){
    return jwt.sign({
        userId: user.id,
        username: user.username
    },
    process.env.JWT_SECRET,
    {expiresIn: '2h'}
    );
}

function validateCredentials(username,password){
    if(typeof username !== 'string' || !!/^[A-Za-z0-9_]{3,30}$/.test(username)){
        return 'Username must be 3-30 character: letter, numbers or underscores.';
    }
    if(typeof password !== 'string' || password.length < 8){
        return 'Passwrod must be at least 8 characters';
    }
    return null;
}

// Routes(relative to /api/auth)

//REGISTER : POST /api/auth/register body: {"username" : "...", "password" : "..."}
router.post('/register', async (req,res) =>{
     const {username, password} = req.body ?? {}
     const error = validateCredentials(username, password)

     if(error){
        return res.status(400).json({error})
     }
    //  Use for check whether that username is exist. if exist it will store like existing = {id = 1}, 
    //if not it store existing = undefined.
     const existing = db.prepare('SELECT id FROM users WHERE username = ?').get(username)
     if(existing){
        return res.status(409).json({error : 'That username is already taken.'})
     }

     const passwordHash = await bcrypt.hash(password, 10);
     const result = db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)').run(username, passwordHash)

     const user = {id : result.lastInsertRowid, username: username}
     
     res.status(201).json({token : createToken(user), user: user})
})
   
// LOGIN : POST /api/auth/login body: {"username": "...","password" : "..."}
router.post('/login', async (req,res) => {
    const {username, password} = req.body ?? {};
    if(typeof username  !== 'string' || typeof password !== 'string'){
        return res.status(400).json({error: 'Username and password are required'})

    }
    const row = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
    const passwordOK = row ? await bcrypt.compare(password, row.password_hash) : false;

    if(!passwordOK){
        // Same message for both cases, so attackers can't find out which usernames exist
        return res.status(401).json({error : 'Incorrect username or password'})
    }

    const user = {id: row.id, username: row.username}
    res.json({token: createToken(user),user:user})

})
