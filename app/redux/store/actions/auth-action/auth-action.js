import {
    LOGOUT_USER_STATE,
    UPDATE_USER_STATE
} from "../../reducers/auth-reducer/auth-reducer";

const authActionFunction = () => {
    return (dispatch) => {
        dispatch(UPDATE_USER_STATE());
    }
}

const logoutAuthActionFunction = () => {
    return (dispatch) => {
        dispatch(LOGOUT_USER_STATE());
    }
}

export { 
    authActionFunction,
    logoutAuthActionFunction
};