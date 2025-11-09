import { ADD_SHAPE_ELEMENT, DELETE_ELEMENT_FROM_SHAPE } from "../../reducers/shap-reducer/shape-reducer";

const addShapeState = (shape) => {
    return (dispatch) => {
        dispatch(ADD_SHAPE_ELEMENT(shape));
    }
}

const deleteElementShape = () => {
    return (dispatch) => {
        dispatch(DELETE_ELEMENT_FROM_SHAPE());
    }
}



export { addShapeState, deleteElementShape };