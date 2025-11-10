"use client";
import ContextMenu from '@/components/context-menu/context-menu';
import ReactDOM from "react-dom/client";
import DrageShap from '@/components/drag-shape/drage-shap';
import DraggableBox from '@/components/draggable-box/draggable-box';
import React, { use, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addShapeState } from './redux/store/actions/shap-action/shap-action';
import { appendReactComponent } from '@/components/handleDivCom/handleDivCom';


const Home = () => {
  const mainPage = useRef();
  // const dispatch = useDispatch();
  // const { shapeState } = useSelector(state => state);
  useEffect(()=>{
    document.title = "Welcome to PDF Maker";
  })
  return (
    <div className='flex h-dvh w-full items-center justify-center overflow-hidden '>
      <div className='h-[800px] w-[560px] flex items-center justify-center bg-white text-black overflow-hidden' id='main-page' ref={mainPage}>
        <ContextMenu />
      </div>
    </div>
  )
}

export default Home;