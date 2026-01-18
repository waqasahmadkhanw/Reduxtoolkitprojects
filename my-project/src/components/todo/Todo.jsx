import React, { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { add, remove, update } from '../../features/todos/todoSlice'

function Todo() {
  //use the useselector to select values from redux store
  const  todos=useSelector((state)=>state.todo.todos)
  //here is useselector values of redux store
  console.log("todos are here",todos)
  const dispatch=useDispatch()
  //to take values Ref input
  const refInput=useRef()
  const {editid,setEditid}=useState(null)
  const addHanddle=()=>{
   if(editid==null){
     const text=refInput.current.value
    console.log("input",text)
    dispatch(add({id:Date.now(),text}))
   }else{
    dispatch(update({id:editid,newtext:text}))
    
   }
    refInput.current.value = '';
  }
  const removeHanddle=(id)=>{
dispatch(remove(id))
  }
  const updateHanddle=(to)=>{
    refInput.current.value=to.text
setEditid(to.id)

  }
  return (
    <div> 
    <h1 className='text-red-700'>Todo App</h1>

      <input type="text" className='w-full px-4 py-2 rounded-xl border border-gray-200 
             bg-white/70 backdrop-blur 
             focus:outline-none focus:ring-2 focus:ring-indigo-500 
             shadow-sm transition' ref={refInput}  placeholder='Enter text'/>
        <button className='text-blue-400 bg-amber-300 height-2xl w-28 mt-6' 
        onClick={addHanddle}>{editid=== null ? 'Update' : 'Add'} </button>
        

      {todos.map((to)=>(
      <li key={to.id}>
        {to.id}
        <h1>{to.text} </h1>
        <button className='text-blue-400 bg-amber-300 height-2xl w-28 mt-6 ml-2' 
        onClick={()=>removeHanddle(to.id)}>Remove</button>
        <button className='text-blue-400 bg-amber-300 height-2xl w-28 mt-6 ml-2' 
        onClick={()=>updateHanddle(to)}>Edit</button>
      </li>
      
    )
    )} </div>
  )
}

export default Todo