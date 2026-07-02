const { default: mongoose } = require('mongoose')
const User = require('../models/userModel')
const uuidv4 = require('uuid').v4
const jwt = require('jsonwebtoken')

function createToken(_id) {
        return jwt.sign({_id}, process.env.SECRET)
}

function generateUUID(req, res) {
        const uuid = uuidv4()
        res.status(200).json(uuid)
}

async function signupUser(req, res) {
        try {
                const { email, password } = req.body

                const user = await User.signup(email, password)
                const token = createToken(user._id)

                res.status(200).json({email: user.email, token})
        }
        catch (error) {
                res.status(400).json({error: error.message})
        }
}

async function loginUser(req, res) {
        try {
                const { email, password } = req.body

                const user = await User.login(email, password)
                const token = createToken(user._id)

                res.status(200).json({email: user.email, token})
        }
        catch (error) {
                res.status(400).json({error: error.message})
        }
}

async function deleteUser(req, res) {
        const { id } = req.params
        console.log(id)

        if (!mongoose.Types.ObjectId.isValid(id)) {
                res.status(400).json({error: 'Invalid id'})
                return
        }

        const userExists = await User.findById(id)
        if (!userExists) {
                res.status(404).json({error: 'User does not exists'})
                return
        }

        const user = await User.findByIdAndDelete(id)

        res.status(200).json(user)
}

module.exports = {
        generateUUID,
        signupUser,
        loginUser,
        deleteUser
}