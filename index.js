require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/facebook',(req, res)=>{
    res.send('my nam is facebook')
})
app.get('/login',(req,res)=>{
    res.send("i am logged in")
})


app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`)
})