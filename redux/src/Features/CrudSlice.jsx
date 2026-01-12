import { createSlice } from "@reduxjs/toolkit";

export const crud = createSlice({
    name: "crud",
    initialState: {record : [], loading : true},
    reducers:{
        addData : (state, action) => {
            state.record.push(action.payload)
        },
        deleteData : (state,action) => {
          let newData = state.record.filter((item) => item.id !== action.payload)
          state.record = newData
        },
        updateData : (state, action) => {
            let singleData = state.record.find((item) => item.id == action.payload.id)
            singleData.name = action.payload.data.name 
            singleData.age = action.payload.data.age 
            singleData.subject = action.payload.data.subject 
            singleData.city = action.payload.data.city
        }
    }
})

export default crud.reducer
export const{ addData, deleteData , updateData } = crud.actions