const Joi = require('joi')

const signUpValidation = (req, res, next)=>{
    const userSchema = Joi.object({
        firstName: Joi.string().trim().pattern(new RegExp("^[A-Za-z]{3,}$")).required().messages({
            "any.required": "First Name is Required",
            "string.empty": "PLease input your FirstNAme",
            "string.pattern.base": "First name must be Alphabets and must be 3 characters long",
        }),
         lastName: Joi.string().trim().pattern(new RegExp("^[A-Za-z]{3,}$")).required().messages({
            "any.required": "Last Name is Required",
            "string.empty": "PLease input your FirstNAme",
            "string.pattern.base": "Last name must be Alphabets and must be 3 characters long",
        }),
        email: Joi.string().email().required().messages({
            "string.email": "Please enter a valid email address",
            "string.empty": "Please enter your email address",
            "any.required": "The email field is required",
        }),
        password: Joi.string().pattern(new RegExp(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/)).required().messages({
            "string.empty": "Please enter your password ",
            "string.pattern.base": "Password must be at least 8 characters and must contain at least one uppercase, one lowercase, and one special character",
            "any.required": "Please input your Password",
        }),

        confirmPassword: Joi.string().pattern(new RegExp(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/)).required().messages({
            "string.empty": "Please enter your password ",
            "string.pattern.base": "Password must be at least 8 characters and must contain at least one uppercase, one lowercase, and one special character",
            "any.required": "Please enter your Password",
        })

        })
    

    const { error } = userSchema.validate(req.body);

    
  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    })
  }
next()
}

const verifyEmailValidation = (req, res, next)=>{
    const verifyEmail = Joi.object({
        email: Joi.string().email().trim().required().messages({
            "string.email": "Please enter a valid email address",
            "string.empty": "Please enter your email address",
            "any.required": "The email field is required",
        }),
        otp: Joi.string().pattern(new RegExp(/^\d{6}$/)).required().trim().messages({
            "string.empty": "Please enter your OTP",
            "string.pattern.base": "OTP must be at least 6 characters",
            "any.required": "Please input your OTP",
        }),

        })
    

    const { error } = verifyEmail.validate(req.body);

    
  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    })
  }
next()
}

const loginValidation = (req, res, next)=>{
    const userSchema = Joi.object({
        email: Joi.string().email().required().messages({
            "string.email": "Please enter a valid email address",
            "string.empty": "Please enter your email address",
            "any.required": "The email field is required",
        }),
        password: Joi.string().pattern(new RegExp(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/)).required().messages({
            "string.empty": "Please enter your password ",
            "string.pattern.base": "Password must be at least 8 characters and must contain at least one uppercase, one lowercase, and one special character",
            "any.required": "Please input your Password",
        }),

        })
    

    const { error } = userSchema.validate(req.body);

    
  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    })
  }
next()
}

const forgotPasswordValidation = (req, res, next)=>{
    const forgotPasswordSchema = Joi.object({
        email: Joi.string().email().required().messages({
            "string.email": "Please enter a valid email address",
            "string.empty": "Please enter your email address",
            "any.required": "The email field is required",
        })
        })
    

    const { error } = forgotPasswordSchema.validate(req.body);

    
  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    })
  }
next()
}

const resetPasswordValidation = (req, res, next)=>{
    const resetPasswordSchema = Joi.object({
        email: Joi.string().email().required().messages({
            "string.email": "Please enter a valid email address",
            "string.empty": "Please enter your email address",
            "any.required": "The email field is required",
        }),
        otp: Joi.string().pattern(new RegExp(/^\d{6}$/)).required().trim().messages({
            "string.empty": "Please enter your OTP",
            "string.pattern.base": "OTP must be at least 6 characters",
            "any.required": "Please input your OTP",
        }),
        password: Joi.string().pattern(new RegExp(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/)).required().messages({
            "string.empty": "Please enter your password ",
            "string.pattern.base": "Password must be at least 8 characters and must contain at least one uppercase, one lowercase, and one special character",
            "any.required": "Please input your Password",
        }),

        confirmPassword: Joi.string().pattern(new RegExp(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/)).required().messages({
            "string.empty": "Please enter your password ",
            "string.pattern.base": "Password must be at least 8 characters and must contain at least one uppercase, one lowercase, and one special character",
            "any.required": "Please enter your Password",
        })

        })
    

    const { error } = resetPasswordSchema.validate(req.body);

    
  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    })
  }
next()
}

const changePasswordValidation = (req, res, next)=>{
    const changePasswordSchema = Joi.object({
        oldPassword: Joi.string().pattern(new RegExp(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/)).required().messages({
            "string.empty": "Please enter your password ",
            "string.pattern.base": "Password must be at least 8 characters and must contain at least one uppercase, one lowercase, and one special character",
            "any.required": "Please input your Password",
        }),
        newPassword: Joi.string().pattern(new RegExp(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/)).required().messages({
            "string.empty": "Please enter your password ",
            "string.pattern.base": "Password must be at least 8 characters and must contain at least one uppercase, one lowercase, and one special character",
            "any.required": "Please input your Password",
        }),

        confirmPassword: Joi.string().pattern(new RegExp(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/)).required().messages({
            "string.empty": "Please enter your password ",
            "string.pattern.base": "Password must be at least 8 characters and must contain at least one uppercase, one lowercase, and one special character",
            "any.required": "Please enter your Password",
        })

        })
    

    const { error } = changePasswordSchema.validate(req.body);

    
  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    })
  }
next()
}

const resendOTPValidation = (req, res, next)=>{
    const resendOtpSchema = Joi.object({
        email: Joi.string().email().required().messages({
            "string.email": "Please enter a valid email address",
            "string.empty": "Please enter your email address",
            "any.required": "The email field is required",
        })
        })
    

    const { error } = resendOtpSchema.validate(req.body);

    
  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    })
  }
next()
}

const updateUserValidation = (req, res, next)=>{
    const updateUserSchema = Joi.object({
        firstName: Joi.string().trim().pattern(new RegExp("^[A-Za-z]{3,}$")).required().messages({
            "any.required": "First Name is Required",
            "string.empty": "PLease input your FirstNAme",
            "string.pattern.base": "First name must be Alphabets and must be 3 characters long",
        }),
         lastName: Joi.string().trim().pattern(new RegExp("^[A-Za-z]{3,}$")).required().messages({
            "any.required": "Last Name is Required",
            "string.empty": "PLease input your FirstNAme",
            "string.pattern.base": "Last name must be Alphabets and must be 3 characters long",
        }),

        })
    

    const { error } = updateUserSchema.validate(req.body);

    
  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    })
  }
next()
}

module.exports={
        signUpValidation,
        verifyEmailValidation,
        loginValidation,
        forgotPasswordValidation,
        resetPasswordValidation,
        changePasswordValidation,
        resendOTPValidation,
        updateUserValidation
}