const express = require("express")
const app = express();
const cors = require("cors")
const path = require("path")

app.use(express.static('./public'))

app.use(cors())

const noteModel = require("./modules/note.module")
const noteController = require("./controllers/note.controller")
app.use(express.json())

app.post("/api/notes", noteController.createNote)

app.get("/api/notes", noteController.fetchNote)

app.delete("/api/notes/:id", noteController.deleteNote)

app.patch("/api/notes/:id", noteController.updateNote)


app.use("*name", (req,res)=>{
    res.sendFile(path.join(__dirname, "..", "/public/index.html"))
})

module.exports = app;