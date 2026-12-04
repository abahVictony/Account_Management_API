const jwt = require('jsonwebtoken')

const userModel = require('../model/user')

exports.authenticate = async(req, res, next) => {
    try {
        const auth = req.headers.authorization;
        if (!auth) {
            return res.status(401).json({
                message: 'Auth Not Found'
            })
        }

        const token = auth.split(' ')[1];
        const decodedToken = await jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findById(decodedToken.id);

        if (!user) {
            return res.status(401).json({
                message: 'Authentication Failed: User not found'
            })
        }

        req.user = decodedToken;
        next()
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({
                message: 'Session Expired: Please Login'
            })
        }
        res.status(500).json({
            message: error.message
        })
    }
}


