const { Photo } = require('../models/photos');

async function createPhoto(photoData, userId, fileId){
    const photo = {
        owner: userId,
        album: null,
        file:fileId,
        url:'',
        thumbnailUrl:'',
        title:photoData.title || '',
        description: photoData.description || '',
        tags: photoData.tags || [],
        metadata: photoData.metadata || {},
        sharedWith: [],
        createdAt: new Date()
    }

    let photoDoc;
    try {
        photoDoc = await Photo.create(photo);
        return photoDoc;
    } catch (error) {
        // Logger.error(`Error occured while creating user. Error details - ${e}`)
        return null;
    }
}

async function getPhotosByUserId(userId){
    try {
        const photo = await Photo.find({ owner: userId }).populate('file');
        return photo;
    }
    catch (e) {
        // Logger.error(`Error occured while getting photos for user id - ${userId} in getPhotosByUserId. Error details - ${e}`)
        return null;
    }
}

module.exports = {
    createPhoto,
    getPhotosByUserId
}