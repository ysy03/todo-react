import { configureStore, createSlice } from "@reduxjs/toolkit";

const user = createSlice({
    name:'user',
    initialState:{
        id:1,
        nickname:'유승엽',
        password:'qwer1234'
    },
    reducers:{
        nullUser(){
            return null;
        },
        isUser(){
            return{
                id:1,
                nickname:'유승엽',
                password:'qwer1234'
            }
        }
    }
})

export const actions = user.actions;

export default configureStore({
    reducer:{
        user:user.reducer
    }
})