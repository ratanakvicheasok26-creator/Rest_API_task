const jwt = require('jsonwebtoken')

//Middleware: check on login whether that login has the valid token.if valit request continue.
function requestAuth(req, res, next){
    const header = req.headers.authorization ?? '';
    const [types, token] = header.split(' ')
//Bearer is tell the server that this req is use token for authentication.
    if(types !== 'Bearer' || !token){
        return res.status(401).json('Please Login First')
    }
    // This is for verify the token to get the userId and username that store in this token
    try{
        const payload = jwt.verify(token, process.env.JWT_SECRET, {algorithms : ['HS256']});
        // store id and username in this to get use in next step
        req.user = {
            id : payload.userID, 
            username : payload.username
        };
        next();
    }
    catch(error){
        return res.status(401).json('Your seession has expierd or is invalidI d. Please Login again.')
    }
}

module.exports = requestAuth;