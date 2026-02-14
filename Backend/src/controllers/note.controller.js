const noteModel = require("../modules/note.module")

async function createNote(req,res){

 const {title, description} = req.body

 const note = await noteModel.create({title, description})

 res.status(201).json({
    message:"note created successfully",
 })

}

async function fetchNote(req,res){

    const note = await noteModel.find()

    res.status(200).json({
        message:"note fetched successfully",
        note
    })
}

async function deleteNote(req,res){
    const id = req.params.id
    
    await noteModel.findByIdAndDelete(id)

    res.status(200).json({
        message:"note deleted successfully."
    })
}

async function updateNote(req,res){
    const { description} = req.body
    const id = req.params.id;

    await noteModel.findByIdAndUpdate(id, { description})

    res.status(200).json({
        message:"note updated successfully."
    })
}

module.exports = {createNote, fetchNote, deleteNote, updateNote}

