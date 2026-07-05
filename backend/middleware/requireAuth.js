const jwt = require('jsonwebtoken')
const User = require('../models/userModel.js')

async function requireAuth(req, res, next) {
        try {
                const { authorization } = req.headers

                if (!authorization) return res.status(401).json({error: 'Authorization token required'})

                const token = authorization.split(' ')[1]

                const { _id } = jwt.verify(token, process.env.SECRET)

                // req.user_id = await User.findOne({ _id }).select('_id') 
                req.user_id = _id /* Avoids db lookup for every request that slows down the request */
                next()
        }
        catch (error) {
                console.log(error)
                res.status(401).json({error: 'Request is not authorized'}) // isnt supposed to be 403?
        }
}

module.exports = requireAuth