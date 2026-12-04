const userModel = require('../model/user');
const bcrypt = require('bcrypt')
const otpGenerator = require('otp-generator')
const sendEmail = require('../utils/email')
const {sendEmailTemplate, existingEmailTemplate, resendOtpTemplate} = require('../utils/emailTemplate')
const jwt = require('jsonwebtoken')
const fs = require('fs')
const cloudinary = require('cloudinary')

exports.signUp = async (req, res) => {
    try {
        const {firstName, lastName, email, password, confirmPassword} = req.body;
        const user = await userModel.findOne({email: email.toLowerCase()})

        if (user && user.isVerified) {
            const fullName = user.firstName + ' ' + user.lastName

            const emailContent = {
            name: fullName,
            email: user.email,
            subject: "SignUp Detected",
            htmlContent: existingEmailTemplate(fullName)

            }
            await sendEmail(emailContent)

            return res.status(200).json({
                message: `If email is Eligible, a verification code will be sent. Please check your inbox`
            })           
        }

        if (user && !user.isVerified ) {
            const otp = await otpGenerator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false})
            const saltedRounds = await bcrypt.genSalt(10)
            const hashedOtp = await bcrypt.hash(otp, saltedRounds)

            const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)

            const fullName = user.firstName + ' ' + user.lastName

            const emailContent = {
            name: fullName,
            email: user.email,
            subject: "Welcome To Abah Pay",
            htmlContent: sendEmailTemplate(fullName, otp, otpExpiresAt.toLocaleString())

        }
        await sendEmail(emailContent)
        user.otp = hashedOtp;
        user.otpExpiresAt = otpExpiresAt
        await user.save()

            return res.status(400).json({
                message: `If email is Eligible, a verification code will be sent. Please check your inbox`
            })           
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: `Password does not match`
            })
        }

        const saltedRounds = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, saltedRounds)
        
        const otp = await otpGenerator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false})
        const hashedOtp = await bcrypt.hash(otp, saltedRounds) 

        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)

        const data = {
            firstName,
            lastName,
            email: email.toLowerCase(),
            password: hashedPassword,
            otp:hashedOtp,
            otpExpiresAt
        }

        const newUser = await userModel.create(data)

        const fullName = newUser.firstName + ' ' + newUser.lastName

        const emailContent = {
            name: fullName,
            email: newUser.email,
            subject: "Welcome To AbahPay",
            htmlContent: sendEmailTemplate(fullName, otp, otpExpiresAt.toLocaleString())

        }
        await sendEmail(emailContent)

        res.status(201).json({
            message: `User Created Successfully`,
            data: {
                "firstName": newUser.firstName,
                "lastName": newUser.lastName,
                "email": newUser.email,
                "isVerified": newUser.isVerified,
                "otpExpiresAt": newUser.otpExpiresAt
            }
        })

    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}


exports.verifyEmail = async(req, res) => {
    try {
        const {email, otp} = req.body;
        const user = await userModel.findOne({email: email.toLowerCase()})

        if (!user) {
            return res.status(404).json({
                message: 'Invalid Email or OTP'
            })
        };

        const isOtpCorrect = await bcrypt.compare(otp, user.otp);

        console.log(isOtpCorrect);
        
        
        if(!isOtpCorrect || new Date() > user.otpExpiresAt ){
            return res.status(400).json({
                message: 'Invalid or Expired OTP'
            })
        }
         if (user.isVerified == true) {
            return res.status(400).json({
                message: 'User Already Verified, please proceed to Login'
            })

         }
        user.isVerified = true;
        user.status = "Active";
        user.otp = null;
        user.otpExpiresAt = null;

        await user.save()

        res.status(200).json({
            message: 'Email verified successfully',
        })


    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.login = async(req, res) => {
    try {
        const {email, password} = req.body
        const user = await userModel.findOne({email:email.toLowerCase()}).select('-password -otp -otpExpiresAt')

        if (!user) {
           return res.status(400).json({
            message: 'Invalid Credentials'
        })
        }

        const checkPassword = await bcrypt.compare(password, user.password);

        if (!checkPassword) {
           return res.status(400).json({
            message: 'Invalid Credentials'
        })
        }


        if (user.isVerified == false) {
            return res.status(403).json({
                message: 'Please verify your email address before logging in.'
            })
        }

        const token = await jwt.sign({
            id: user._id, 
            email: user.email
        }, process.env.JWT_SECRET, {expiresIn: '30m'})

        res.status(200).json({
            message: 'Login Successful',
            data: user,
            token: token
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.forgotPassword = async (req, res) => {
    try {
        const {email} = req.body
        const user = await userModel.findOne({email:email.toLowerCase()})

        if (!user) {
           return res.status(200).json({
            message: 'A code has been sent to your email. Please check your inbox'
        })
        }
        const otp = await otpGenerator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false})
        const saltedRounds = await bcrypt.genSalt(10)
        const hashedOtp = await bcrypt.hash(otp, saltedRounds);
        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)

        const fullName = user.firstName + ' ' + user.lastName

        const emailContent = {
            name: fullName,
            email: user.email,
            subject: "Forgot Password",
            htmlContent: sendEmailTemplate(fullName, otp, otpExpiresAt.toLocaleString())

        }
        await sendEmail(emailContent)

        user.otp = hashedOtp;
        user.otpExpiresAt = otpExpiresAt

        await user.save()

        res.status(200).json({
            message: 'Password Forgot Successfully'
        })

    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.resetPassword = async (req, res) => {
    try {
        const {email, otp, password, confirmPassword} = req.body
        const user = await userModel.findOne({email: email.toLowerCase()})

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: 'Password Does Not Match'
            })
        }
        if (!user) {
            return res.status(400).json({
                message: 'Please Check your email'
            })
        }

        const isOtpCorrect = await bcrypt.compare(otp, user.otp)

        if (!isOtpCorrect || new Date > user.otpExpiresAt) {
            return res.status(400).json({
                message: 'Invalid Or Expired OTP'
            })
        }

        // if (!user.isVerified) {
        //     return res.status(400).json({
        //         message: 'User is not Verified'
        //     })
        // }

        const saltedRounds = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, saltedRounds)

        user.password = hashedPassword;
        user.otp = null;
        user.otpExpiresAt = null
        await user.save()

        res.status(200).json({
            message: 'Password Reset Successful'
        })


    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.changePassword = async (req, res) => {
    try {
        const {id} = req.user;
        const {oldPassword, newPassword, confirmPassword} = req.body;
        const user = await userModel.findById(id);

        if (!user) {
            return res.status(404).json({
                message: 'User Does Not Exist'
            })
        }
        const isPasswordCorrect = await bcrypt.compare(oldPassword, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({
                message: 'Incorrect Old Password'
            })
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                message: 'Password Does Not Match'
            })
        }

        const saltedRounds = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, saltedRounds);

        user.password = hashedPassword;
        await user.save();

        res.status(200).json({
            message: 'Password Changed Successfully'
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.resendOtp = async (req, res) => {
    try {
        const {email} = req.body;
        const user = await userModel.findOne({email: email.toLowerCase()});
        if (!user) {
            return res.status(404).json({
                message: 'User Does Not Exist'
            })
        }

        const otp = await otpGenerator.generate(6, {upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars:false});
        const saltedRounds = await bcrypt.genSalt(10)
        const hashedOtp = await bcrypt.hash(otp, saltedRounds)

        const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)

        user.otp = hashedOtp
        user.otpExpiresAt = otpExpiresAt

        await user.save()

        const fullName = user.firstName + ' ' + user.lastName
        const emailContent = {
            name: fullName,
            subject: 'Resend OTP',
            email: user.email,
            htmlContent:resendOtpTemplate(fullName, otp, otpExpiresAt.toLocaleString())
        }
        await sendEmail(emailContent)

        res.status(200).json({
            message: 'Resend OTP Successfull'
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.retrieveUserProfile = async(req, res)=> {
    try {
        const {id} = req.user
        const user = await userModel.findById(id)

        if (!user) {
            return res.status(404).json({
                message: 'User Not Found'
            })
        }

        res.status(200).json({
            message: 'User Retrieved Successful',
            data: {
                "firstName": user.firstName,
                "lastName": user.lastName,
                "email": user.email,
                "isVerified": user.isVerified,
                "profilePicture": user.profilePicture
            }
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.updateUser = async (req, res) => {
    try {
        const {id} = req.user;
        const {firstName, lastName} = req.body

        const data = {
            firstName,
            lastName
        }

        const updatedUser = await userModel.findByIdAndUpdate(id, data, {new: true})

        res.status(200).json({
            message: 'User Updated Successfully',
            data: {
                "firstName": updatedUser.firstName,
                "lastName": updatedUser.lastName,
                "email": updatedUser.email,
                "isVerified": updatedUser.isVerified,
                "profilePicture": updatedUser.profilePicture
            }
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.uploadOrUpdateUserProfile = async (req, res) => {
    try {
        const {id} = req.user
        const file = req.file
        const  user = await userModel.findById(id)

        if (!file) {
            return res.status(400).json({
                message: 'No File Was Uploaded'
            })
        }

        if (!user) {
            return res.status(404).json({
                message: 'User Not Found'
            })
        }
        const result = await cloudinary.uploader.upload(file.path);

        if (user.profilePicture && user.profilePicture.imageId) {
                 await cloudinary.uploader.destroy(user.profilePicture.imageId);
            }


        if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
        }


        const updatedUser = await userModel.findByIdAndUpdate(id, {
                profilePicture: {
                    imagePath: result.secure_url,
                    imageId: result.public_id
                }}, {new: true})

        res.status(200).json({
            message: 'User Profile Picture Uploaded Successfull',
            data: {
                "firstName": updatedUser.firstName,
                "lastName": updatedUser.lastName,
                "email": updatedUser.email,
                "isVerified": updatedUser.isVerified,
                "profilePicture": updatedUser.profilePicture
            }
        })

    } catch (error) {
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
         res.status(500).json({
            error: error.message
        })
    }
}