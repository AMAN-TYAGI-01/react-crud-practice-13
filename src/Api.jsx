import { useEffect, useState } from "react"
import axios from 'axios'

function Api(){

    const[frm,setfrm]=useState([])
    const[shw,setshw]=useState([])
    const[edit,setedit]=useState([])
    function datainsert(e){
        const{name,value}=e.target
        setfrm({...frm,[name]:value})
        
    
    }
    function datasubmit(e){
        axios.post('http://localhost:3000/Student',frm)
        .then(alert("data insert succesfully!!!"))
    }

    useEffect((e)=>{
        axios.get('http://localhost:3000/Student')
        .then(res=>{
            setshw(res.data)
        })
    })

    function del(id){
        axios.delete(`http://localhost:3000/Student/${id}`)
        .then(alert("data deleted succesfully!!"))
    }

    function editdata(e){
        const{name,value}=e.target
    
        setedit({...edit,[name]:value})
        
    }
    function finalsubmit(e){
        axios.put(`http://localhost:3000/Student/${edit.id}`,edit)
        .then(alert("data updated !!!"))
    }

    return(<>
    
    <h1>insert form</h1>

        <form onSubmit={datasubmit} >
            NAME: <input type="text" name="name" onChange={datainsert} />
            EMAIL: <input type="email" name="email" onChange={datainsert} />
            AGE: <input type="age" name="age" onChange={datainsert} />
            <input type="submit" value="register" />
        </form>

<table border="2" style={{marginTop:10}}>
    <tr>
        <th>ID</th>
        <th>NAME</th>
        <th>EMAIL</th>
        <th>AGE</th>
        <th>DELETE</th>
        <th>EDIT</th>
    </tr>
{
    shw.map((e)=>{
        return(<>
        
        <tr>
            <td>{e.id}</td>
            <td>{e.name}</td>
            <td>{e.email}</td>
            <td>{e.age}</td>
            <td><button onClick={()=>del(e.id)}>DELETE</button></td>
            <td><button onClick={()=>setedit(e)}>EDIT</button></td>
        </tr>

        </>)
    })
}
</table>

<h1>Edit form</h1>

<form onSubmit={finalsubmit}>
    NAME: <input type="text" name="name" value={edit.name} onChange={editdata}/>
    EMAIL: <input type="email" name="email" value={edit.email} onChange={editdata} />
    Age: <input type="number" name="age" value={edit.age} onChange={editdata} />
    <input type="submit" value="update"/>
</form>
    
    </>)
}
export default Api