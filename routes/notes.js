const express = require("express");
const router = express.Router();
const Logger = require("../services/loggerService");
const { Note } = require("../models/notes");
const auth = require('../middleware/auth');
const mongoose = require('mongoose');

router.post('/', auth, async (req, res) => {
    try {
        Logger.info('creating node')
        const notebody = {owner:req.userId, ...req.body};
        const note = await Note.create(notebody);
        res.status(200).json({status:'ok',note: JSON.stringify(note)});
    } catch (error) {
        return res.send(`{"status": "bad request", "message": "${JSON.stringify(error)}"}`).status(400)
    }
})

router.get('/', auth, async (req, res) => {
    try {
        notes = await Note.find({owner:req.userId}).populate('owner');
        res.status(200).json({status:'ok',notes: notes});
    } catch (error) {
        return res.send(`{"status": "bad request", "message": "${JSON.stringify(error)}"}`).status(400)
    }
})

router.put('/', auth, async(req, res) => {
    try {
        newNote = req.body.newNote
        Logger.info(`searching for not with id: ${req.params['id']}`)
        note = await Note.findOne({_id:newNote.id});
        if(!note) {
            return res.send(`{"status": "bad request", "message": "could not find note to update"}`).status(400)
        }
        else {
            const filter = { _id: newNote.id };
            const update = { ...newNote.update };

            await Note.findOneAndUpdate(filter, update, {
                new: false
            })
        }
        return res.send(`{"status":"ok", "message":"Note was updated"}`)

    } catch (error) {
        return res.send(`{"status": "bad request", "message": "${JSON.stringify(error)}"}`).status(400)
    }
})
module.exports = router;