const mongoose = require('mongoose')

const noteSchema = mongoose.Schema({
    id: mongoose.Schema.Types.ObjectId,
    title: {type: String, required:true},
    content: {type: String, required:true},
    pinned: {type: Boolean, default: false},
    timestamp: {type:Date,default: Date.now()}
})

module.exports = mongoose.model("Note",noteSchema)