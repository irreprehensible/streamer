const express = require('express');
const router = express.Router();
const photoService = require('../services/photoService');
const Logger = require('../services/loggerService');
const { Photo } = require('../models/photos');
const { upload } = require('../middleware/multer');
const auth = require('../middleware/auth');
const fs = require('fs');
const { uploadFile } = require('../services/fileService');

router.post('/', auth, upload.single('file'), async (req, res) => {
    try {
        Logger.info(`Uploading photo for user ${req.userId}`);
        let fileObj;
        if (req.file) {
            fileObj = await uploadFile(req.file);
        } else {
            return res.status(400).json({ status: 'fail', message: 'No file uploaded' });
        }

        const photoObj = JSON.parse(req.body.photo)

        const photo = await photoService.createPhoto(photoObj, req.userId, fileObj._id);

        Logger.info(`Photo uploaded successfully with id ${photo._id}`);
        res.status(200).json({ status: 'ok', message: 'Photo uploaded successfully', photoId: photo._id });

    } catch (error) {
        Logger.error(`Error uploading photo: ${error.message}`);
        res.status(500).json({ status: 'fail', message: 'Photo upload failed', error: error.message });
    }
});

router.get('/', auth, async (req, res) => {
    try {
        const photos = await photoService.getPhotosByUserId(req.userId);
        res.status(200).json({ status: 'ok', photos });
    } catch (error) {
        return res.status(500).json({ status: 'fail', message: 'Could not retrieve photos', error: error.message });
    }
})

module.exports = router;