const express = require('express')
const Note = require('../models/note')
const mongoose = require('mongoose')
const router = express.Router()

router.get('/',(req,res)=>{
    Note.find().sort({pinned: -1})
    .then((result)=>{
        res.status(200).json({
            note : result
        })
    })
    .catch((err)=>{
        console.log(err)
        res.status(200).json({
            error: err
        })
    })
})

router.get('/:id',(req,res)=>{
    Note.findById({_id: req.params.id})
    .then((result)=>{
        res.status(200).json({
            note : result
        })
    })
    .catch((err)=>{
        console.log(err)
        res.status(200).json({
            error: err
        })
    })
})

router.put('/:id/pin',(req,res)=>{
    Note.findById({_id: req.params.id})
    .then((note)=>{
        if (!note) {
            return res.status(401).json({
                msg: "Not Found"
            })
        }
        note.pinned = !note.pinned
        return note.save()
    })
    .then((result)=>{
        res.status(200).json({
            pin : result
        })
    })
    .catch((err)=>{
        res.status(500).json({
            error : err
        })
    })
})

router.post('/',(req,res)=>{
    const newNote = new Note({
        _id: new mongoose.Types.ObjectId,
        title: req.body.title,
        content: req.body.content
    })
    newNote.save()
    .then((result)=>{
        res.status(200).json({
            note : result
        })
    })
    .catch((err)=>{
        console.log(err)
        res.status(200).json({
            error: err
        })
    })
})

router.delete('/:id',(req,res)=>{
    Note.deleteOne({_id: req.params.id})
    .then((result)=>{
        res.status(200).json({
            note : result,
            msg: 'delete complete'
        })
    })
    .catch((err)=>{
        console.log(err)
        res.status(200).json({
            error: err
        })
    })
})

router.put('/:id',(req,res)=>{
    Note.findOneAndUpdate({_id: req.params.id},req.body)
    .then((result)=>{
        res.status(200).json({
            note : result,
            msg: 'update complete'
        })
    })
    .catch((err)=>{
        console.log(err)
        res.status(200).json({
            error: err
        })
    })
})

router.get('/get/count',(req,res)=>{
    Note.find().countDocuments()
    .then((result)=>{
        res.status(200).json({
            total: result
        })
    })
    .catch((err)=>{
        console.log(err)
        res.status(500).json({
            error : err
        })
    })
})

module.exports = router