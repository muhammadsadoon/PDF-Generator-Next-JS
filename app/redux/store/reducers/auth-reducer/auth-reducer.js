import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    isAuthrizated: null,
    userList: []
}
const authSlice = createSlice({
    name: "auth",
    initialState: initialState,
    reducers: {
        UPDATE_USER_STATE: (state,action) => {
            console.log("state: ", state, action.payload);
            const obj = {
                name: "saad",
                email: "SaadAli@gmail.com",
                password: "Saad123323"
            }
            const cloneState = JSON.parse(JSON.stringify(state));
            cloneState.isAuthrizated = obj;
            cloneState.userList.push(obj);
            return cloneState;
        },
        LOGOUT_USER_STATE: (state) => {
            let cloneState = JSON.parse(JSON.stringify(state));
            cloneState.isAuthrizated = null
            return cloneState;
        }
    },
})

export const { UPDATE_USER_STATE, LOGOUT_USER_STATE } = authSlice.actions
export default authSlice.reducer