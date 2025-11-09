import { createSlice } from "@reduxjs/toolkit";

const initailState = {
    element: null,
    zIndex: 0,
}

const shapeSlice = createSlice({
    name: "shape",
    initialState: initailState,
    reducers: {
        ADD_SHAPE_ELEMENT: (state, action) => {
            state.element = action.payload;

        },
        DELETE_ELEMENT_FROM_SHAPE: (state, action) => {


        },

    }
});

export const { ADD_SHAPE_ELEMENT, DELETE_ELEMENT_FROM_SHAPE } = shapeSlice.actions;
export default shapeSlice;
