const express=require("express")
const app=express()

app.use(express.json())

const notes=[]


app.post("/notes",(req,res)=>{
    console.log(req.body)
    notes.push(req.body)
    res.status(201).json({
        message:"message posted"
    })
})

app.get("/notes",(req,res)=>{
    res.status(200).json({
        message:"response sended",
        notes:notes
    })
})

app.delete("/notes/:index",(req,res)=>{
    const index=req.params.index
    delete notes[index]
    res.status(200).json({
        message:"index sended succesfully"

    })
})

app.patch("/notes/:index",(req,res)=>{
    const index=req.params.index
    const description=req.body.description
    notes[index].description=description
    res.status(200).json({
        message:"index got updated"
    })
})





module.exports=app