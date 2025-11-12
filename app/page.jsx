"use client";
import React, { useEffect, useRef } from 'react'
import ContextMenu from '@/components/context-menu/context-menu';
const Home = () => {
  const mainPage = useRef();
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