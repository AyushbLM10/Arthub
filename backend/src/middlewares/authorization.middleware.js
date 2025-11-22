const jwt = require('jsonwebtoken');

const authorize = (req,res,next) => {
    try {
        const bearerToken = req.headers['authorization']?.split(' ')[1];
        if(!bearerToken){
            return res.status(403).json({message: "Token not found"});
        }

        const decoded = jwt.verify(bearerToken, process.env.JWT_KEY);

        req.user = decoded;
        next();
    } catch (error) {
        console.error("Authorization Error: ", error);
        return res.status(401).json({message: "Not authroized, invalid token",success:false});
    }
}

module.exports = {authorize};