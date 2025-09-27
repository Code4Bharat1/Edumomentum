// app/about/page.jsx
"use client";

import About from "@/components/About/About";
import Navbar from "@/components/Navbar/Navbar";


export default function Page() {
 return (
   <div className="w-screen min-h-screen overflow-x-hidden bg-white">
     <Navbar />
    
     <About />
    
     
    
   </div>
 );
}
