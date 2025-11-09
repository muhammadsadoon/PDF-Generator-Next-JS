"use client"
import SideBar from "@/components/side-bar/side-bar";
import "./globals.css";
import store from "./redux/store/store";
import { Provider } from "react-redux";
import { useEffect } from "react";
export default function RootLayout({ children }) {
  useEffect(()=>{
    // mainPage();
  })
  return (
    <html lang="en">
      <body
        cz-shortcut-listen="true"
        onContextMenu={(e)=> e.preventDefault()}
      >
        <div className='flex h-dvh w-full items-center justify-center'>
          <div className='text-white min-w-[260px] w-1/6 bg-[#373737c1] p-3 flex items-center backdrop-blur-2xl h-full'>
            <SideBar />
          </div>
          <div className='w-10/12'>
            <Provider store={store}>
              {children}
            </Provider>
          </div>
        </div>

      </body>
    </html>
  );
}
