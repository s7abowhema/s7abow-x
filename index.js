const express = require('express')
const multer = require('multer')
const path = require('path')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.static(__dirname))

// حفظ مؤقت داخل /tmp
const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, '/tmp')

    },

    filename: (req, file, cb) => {

        const shortId =
            Math.random()
            .toString(36)
            .substring(2, 8)

        cb(
            null,
            shortId + path.extname(file.originalname)
        )

    }

})

const upload = multer({ storage })

// API رفع الملفات
app.post(
'/api/upload',
upload.single('file'),
(req, res) => {

    if(!req.file){

        return res.json({
            status:false,
            message:'No file uploaded'
        })

    }

    // رابط الملف
    const fileUrl =
`${req.protocol}://${req.get('host')}/${req.file.filename}`

    res.json({

        status:true,
        creator:'s7abow',
        filename:req.file.filename,
        url:fileUrl

    })

})

app.get('/', (req, res) => {

    res.sendFile(
        path.join(__dirname, 'index.html')
    )

})

module.exports = app