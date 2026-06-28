require('dotenv').config();
const express = require('express')
const path = require('path')
const os = require('os')
const fs = require('fs')
const app = express()


//ENVS

const PORT = Number(process.env.PORT) || 5000

// PATHS

const publicPath = path.join(__dirname, 'public')
const websitePath = path.join(__dirname, 'public', 'index.html')

// Middleware

app.use('/', express.static(publicPath));


app.get('/', (req,res)=>{
    return res.sendFile(websitePath)
})

app.all('*', (req,res)=>{
    return res.status(404).sendFile(path.join(publicPath, 'error.html'))
})


app.listen(PORT, ()=>{
    console.log(`Server is Running at PORT ${PORT}`)
})
