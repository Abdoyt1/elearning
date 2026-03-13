//Store.jsx
import { configureStore } from "@reduxjs/toolkit";
import CoursReducer from '../Slice/coursSlice';
export const store=configureStore({
    reducer:{
        courses:CoursReducer
    }
})