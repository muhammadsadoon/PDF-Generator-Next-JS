import { combineReducers } from "redux";
import reducer from "./auth-reducer/auth-reducer";
import shapeSlice from "./shap-reducer/shape-reducer";

const rootReducer =  combineReducers({
    authState: reducer,
    shapeState: shapeSlice.reducer
});

export default rootReducer