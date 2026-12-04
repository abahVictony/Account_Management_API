const multer = require('multer');

const storage = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null, 'uploads/')
    },

    filename: (req, file, cb)=>{
        const date = Date.now();
        const randomNumber= Math.floor(Math.random() * 1E8)
        const ext = file.originalname.split('.').pop()
        const fileName = `IMG_${date}_${randomNumber}.${ext}`

        cb(null, fileName)
    }
})

const fileFilter = (req, file, cb) =>{
    if (file.mimeType.startsWith('image/')) {
        cb(null, true)
    } else {
        cb(new Error('Only Image Allowed'))
    }
}

const limit = {
    fileSize: 10 * 1024 * 1024
}

const uploads = multer({
    storage,
    fileFilter,
    limit
})

module.exports = uploads