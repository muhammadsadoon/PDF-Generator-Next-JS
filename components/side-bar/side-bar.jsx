"use client"
import React, { useState } from 'react'
import { appendReactComponent } from '../handleDivCom/handleDivCom';
import domtopdf from 'dom-to-pdf';
import DraggableText from '../draggable-box/draggable-box';
import DrageShap from '../drag-shape/drage-shap';

const SideBar = () => {
    const [text, setText] = useState("");
    const [size, setSize] = useState("");
    const [textColor, setTextColor] = useState("#000000");
    const [shapeSelect, setShapeSelect] = useState("circle");
    const [shapeHeight, setShapeHeight] = useState("");
    const [shapeWidth, setShapeWidth] = useState("");
    const [shapeColor, setShapeColor] = useState("#000000");

    /******  handle Save Pdf File.  ******/
    const handleSavePDF = () => {
        const mainEl = document.getElementById("main-page");
        domtopdf(mainEl, {
            filename: 'test.pdf'
        }, function (pdf) {
            console.log('done');
            alert("PDF Downloading...");
        })

    }

    const addText = () => {
        appendReactComponent(DraggableText, "main-page", { children: text, size: size + "px", color: textColor })
        setText("");
        setSize("");
        setTextColor("#000000");
    }
    const addShape = () => {
        appendReactComponent(DrageShap, "main-page", { shape: shapeSelect, color: shapeColor, height: shapeHeight , width: shapeWidth });
        setShapeHeight("");
        setShapeSelect("");
        setShapeWidth("");
        setShapeColor("#000000")
    }


    return (
        <ul className='flex items-center justify-center gap-3 flex-col h-full w-full'>
            <li
                className=' h-1/2 w-full flex items-center justify-center'
            >
                <h1 className='text-2xl'>OwnPDF</h1>
            </li>
            <li
                className='h-full w-full flex items-center justify-center flex-col'
            >
                <ul className='flex flex-col gap-3'>
                    <li className='border p-2'>
                        <h1 className='text-xl'>Text:</h1>
                        <input type="text" value={text}
                            placeholder='type Text here...'
                            onChange={(e) => setText(e.target.value)}
                            className='h-6 my-2 w-full border border-white focus:outline-0 p-2 '
                        />
                        <input type="number"
                            value={size}
                            placeholder='Font Size'
                            onChange={(e) => setSize(e.target.value)}
                            className='h-6 my-2 w-full border border-white focus:outline-0 p-2 '
                        />
                        <input type="color"
                            value={textColor}
                            onChange={(e) => setTextColor(e.target.value)}
                            className='h-10 my-2 w-full border border-white focus:outline-0 p-2 '
                        />
                        <button className='bg-sky-400 p-2 font-semibold rounded-lg' onClick={addText} >Add Text</button>
                    </li>
                    <li className='border p-2'>
                        <h1 className='text-xl'>Shape:</h1>
                        <div className='w-full h-8 flex justify-around items-center '>
                            <h2>Select Shape:</h2>
                            <select value={shapeSelect} className='text-white focus:text-black' onChange={e => setShapeSelect(e.target.value)}>
                                <option value="circle">🔴Circle</option>
                                <option value="square">🟥square</option>
                            </select>
                        </div>
                        <h1 className='text-md'>Height</h1>
                        <input type="number"
                            value={shapeHeight}
                            onChange={(e) => setShapeHeight(e.target.value)}
                            className='h-6 my-2 w-full border border-white focus:outline-0 p-2 '
                        />
                        <h1 className='text-md'>width</h1>
                        <input type="number"
                            value={shapeWidth}
                            onChange={(e) => setShapeWidth(e.target.value)}
                            className='h-6 my-2 w-full border border-white focus:outline-0 p-2 '
                        />
                        <input type="color"
                            value={shapeColor}
                            onChange={(e) => setShapeColor(e.target.value)}
                            className='h-6 my-2 w-full border border-white focus:outline-0 p-2 '
                        />
                        <button className='bg-sky-400 p-2 font-semibold rounded-lg' onClick={addShape} >Add Shape</button>
                    </li>
                </ul>
            </li>
            <li
                className='flex items-center justify-center h-full w-full'
            >
                <button onClick={handleSavePDF} className='bg-sky-400 p-3 rounded-lg font-semibold'>
                    Save as PDF
                </button>
            </li>

        </ul>
    )
}


export default SideBar;