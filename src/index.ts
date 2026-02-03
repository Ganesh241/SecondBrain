import express from "express";

const app=express()

app.post('/api/v1/signup',(req,res)=>{
    res.status(201).json('ok')
})

app.post('/api/v1/signin',(req,res)=>{
    res.status(201).json('ok')
})

app.post('/api/v1/content',(req,res)=>{
    res.status(201).json('ok')
})

app.get('/api/v1/content',(req,res)=>{
    res.status(201).json('ok')
})
app.post('/api/v1/brain/share',(req,res)=>{
    res.status(201).json('ok')
})

app.get('/api/v1/brain/:sharelink',(req,res)=>{
    res.status(201).json('ok')
})

app.listen(3000,()=>{
    console.log('server running on port 3000');
    
})