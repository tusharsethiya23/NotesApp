import React, { useEffect, useState } from 'react'
import axios from "../../Frontend/node_modules/axios"

const App = () => {

  const [note, setNote] = useState([
    {
      title: "title 1",
      description: "desc"
    },
    {
      title: "title 2",
      description: "desc"
    },
    {
      title: "title 3",
      description: "desc"
    },
  ])

  function fetchData() {
    axios.get("http://localhost:3000/api/notes")
      .then(res => {
        setNote(res.data.note)
      })
  }
  useEffect(()=>{
    fetchData()
  },[])

  function handleSubmit(e){
    e.preventDefault();

    const {title, description} = e.target.elements;

    if(title.value =='' || description.value == ''){
       return alert("fill the details first.")
    }

    axios.post("http://localhost:3000/api/notes",{
      title:title.value,
      description:description.value
    }).then(res=>{
      fetchData();
    })
    
    title.value = ''
    description.value = ''
  
  }

  function deleteNote(noteId){
    axios.delete("http://localhost:3000/api/notes/" + noteId)
    .then(res=>{
      fetchData();
    })
  }

  function updateNote(noteId){
    const description = prompt("enter description...")
    axios.patch("http://localhost:3000/api/notes/" + noteId,{
      description:description
    }).then(res=>{
      fetchData();
      console.log(description)
    })
  }
  


  return (
    <div className='container' >


      <form onSubmit={handleSubmit} >
        <input type="text" placeholder='enter title...' name = "title" />
        <input type="text" placeholder='enter description...' name = "description" />
        <button>Create</button>
      </form>

      <div className='note-container' >
        {
          note.map((note, id) => {
            return <div className='note' key={id} >
              <h1>{note.title}</h1>
              <p>{note.description}</p>
              <button className='delete-btn' onClick={()=>deleteNote(note._id)} >Delete</button>
              <button className='update-btn' onClick={()=>updateNote(note._id)} >update</button>
            </div>

          })
        }

      </div>

    </div>
  )
}

export default App
