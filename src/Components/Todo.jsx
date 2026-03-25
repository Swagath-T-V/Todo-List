import React,{useState,useRef,useEffect} from 'react'
import "./Todo.css"

import { RiDeleteBin2Fill } from "react-icons/ri";
import { FaEdit } from "react-icons/fa";
import { MdOutlineDoneAll } from "react-icons/md";

function Todo() {
    const [input,setInput] = useState("")
    const [datas,setDatas] = useState([])
    const [editId,setEditId] = useState(0)
    const [error,setError] = useState('')

    const inputRef = useRef(null)

    useEffect(()=>{
        inputRef.current.focus()
    },[])

    useEffect(() => {
        if (error) {
            const timer = setTimeout(() => setError(""), 3000);
            return () => clearTimeout(timer);
        }
    }, [error]);


    const handleSubmit = (e) => {
        e.preventDefault()
    }

    const addTodo = ()=>{

        const trimmed = input.trim().toLowerCase()

        if(!trimmed){
            setError("Todo cannot be empty");
            return;
        }

        const isDuplicate = datas.some(todo => todo.list.trim().toLowerCase() === trimmed && todo.id !== editId )

        if(isDuplicate) {
            setError("This todo already exists");
            return;
        }

        if(editId){
            const updated = datas.map(todo => todo.id === editId ? { ...todo, list: input } : todo );
            setDatas(updated)
            setEditId(0)
            setInput('')
            setError('');
            return;
        }

        setDatas([...datas, { id: Date.now(), list: input, status: false }]);
        setInput('');
        setError('');
    }

    const onDelete = (id) => {
        setDatas(datas.filter((item) => item.id !== id))
    } 
    
    const onComplete = (id) => {
        let complete = datas.map((list) => {
            if(list.id === id ){
                return ({...list, status : !list.status })
            }
            return list
        })
        setDatas(complete)
    }

    const onEdit = (id)=> {
        let forEdit = datas.find((val) => val.id === id )
        setInput(forEdit.list)
        setEditId(forEdit.id)
    }

  return (
    <div className='container'>
        <h2>TODO APP</h2>
        <form className='form-group' onSubmit={handleSubmit}>
            <input type="text" value={input} ref={inputRef} placeholder='Enter your Todo'className='form-control' onChange={(event)=>setInput(event.target.value)}/>
            <button type="button" onClick={addTodo}> {editId ? 'UPDATE' : 'ADD' }</button>
        </form>
        {error && <p className="error">{error}</p>}
        <div className='list'> 
            <ul>
                {
                    datas.map((val) => (
                        <li key={val.id} className='list-items'>
                            <div className='list-item-list' id={val.status ? "list-status" : ""}>  {val.list} </div>
                           <span>
                                <MdOutlineDoneAll className='list-item-icons' id='complete' onClick={()=>onComplete(val.id)}/> 
                                <FaEdit className='list-item-icons' id='edit' onClick={()=>onEdit(val.id)}/> 
                                <RiDeleteBin2Fill className='list-item-icons' id='delete' onClick={()=>onDelete(val.id)}/>
                           </span>
                        </li>
                    ))
                }
            </ul>
        </div>
    </div>
  )
}

export default Todo