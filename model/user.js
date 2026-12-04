const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    isVerified: {
        type: Boolean,
        default: false,
        required: true
    },
    profilePicture: {
        imagePath: { type: String },
        imageId: { type: String }
    },
    otp: {
        type: String
    },
    otpExpiresAt:{
        type: Date
    }
},{
    timestamps: true
})

const userModel = mongoose.model('Users', userSchema)

module.exports = userModel
