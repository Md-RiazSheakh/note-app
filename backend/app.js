const express = require('express')
const app = express()
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
const note = require('./routes/note')
const cors = require('cors')

mongoose.connect('mongodb://localhost:27017/')
.then((res)=>{
    console.log('mongodb connected')
})
.catch((err)=>{
    console.log('mongodb disConnected')
})

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: false}))

app.use(cors())

app.use('/note',note)

app.get('/',(req,res)=>{
    res.status(200).json({msg:"yes"})
})

module.exports = app