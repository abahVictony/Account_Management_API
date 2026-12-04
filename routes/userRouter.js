const router = require('express').Router()

const { signUp, verifyEmail, login, forgotPassword, resetPassword, changePassword, resendOtp, retrieveUserProfile } = require('../controllers/userController')
const { authenticate } = require('../middleware/authentication')

router.post('/signUp', signUp)
router.post('/verifyEmail', verifyEmail)
router.post('/login', login)
router.post('/forgotPassword', forgotPassword)
router.post('/resetPassword', resetPassword)
router.post('/changePassword', authenticate, changePassword)
router.post('/resendOtp', resendOtp)
router.get('/userProfile', authenticate, retrieveUserProfile)

module.exports = router