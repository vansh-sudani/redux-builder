import React, { useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { addData, deleteData, updateData } from '../Features/CrudSlice'

export default function Crud() {
    const [formData , setFormData] = useState({
        name:"",
        age:"",
        subject:"",
        city:""
    })


    const dispatch = useDispatch()

    const data = useSelector((state) => {
        return state.CrudKey.record
    })

    const [editIndex , setEditIndex] = useState(null)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:e.target.value,
            id:Date.now()
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData)

       if(editIndex == null){
         dispatch(addData(formData))
       }

       else{
        dispatch(updateData({id: editIndex , data : formData}))
       }


        setFormData({
            name:"",
            age:"",
            subject:"",
            city:""
        })

        setEditIndex(null)
    }


    const handleDelete = (id) => {
        dispatch(deleteData(id))
    }

    const handleEdit = (id) => {
        const singleData = data.find((item) => item.id == id)
        setFormData({
            name : singleData.name,
            age : singleData.age,
            subject : singleData.subject,
            city : singleData.city
        })
        setEditIndex(id)
    }

  return (
    <div>
      <h1>Redux</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter your name' name='name' onChange={handleChange} value={formData.name}/>
        <input type="text" placeholder='Enter your age' name='age' onChange={handleChange} value={formData.age}/>
        <input type="text" placeholder='Enter your subject' name='subject' onChange={handleChange} value={formData.subject}/>
        <select name="city" onChange={handleChange} value={formData.city}>
            <option value="" hidden>Select City</option>
            <option value="Rajkot">Rajkot</option>
            <option value="Surat">Surat</option>
            <option value="Valsad">Valsad</option>
        </select>
        <button type='submit'>AddData</button>
      </form>
      <table width={"100%"} border={1}>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Subject</th>
                <th>City</th>
                <th colSpan={2}>Actions</th>
            </tr>
        </thead>
        <tbody>
            {
                data.map((e,i) => {
                    return(
                        <tr key={i}>
                            <td>{e.id}</td>
                            <td>{e.name}</td>
                            <td>{e.age}</td>
                            <td>{e.subject}</td>
                            <td>{e.city}</td>
                            <td><button onClick={() => handleEdit(e.id)}>Edit</button></td>
                            <td><button onClick={() => handleDelete(e.id)}>Delete</button></td>
                        </tr>
                    )
                })
            }
        </tbody>
      </table>
    </div>
  )
}
