'use client'

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const Box = () => {
    const boxParent = useRef(null);
    useGSAP(() => { 
        gsap.to('.tobbe', { x: 400, rotateZ: 720, duration: 4, delay: 2, stagger: 1, ease: 'sine' })
        gsap.from('.ebbot', { x: 400, rotateZ: 720, duration: 4, delay: 2, stagger: 1 })
        gsap.fromTo('.tobias', { x: 400, y: 200, rotateZ: 720 }, { x: 0, rotateZ: 0, duration: 4, y:-240, stagger: 1, delay: 2 })
    }, {scope: boxParent})
    return <div ref={boxParent}>
        <div className="tobbe p-5 bg-red-400"></div>
        <div className="tobbe p-5 bg-red-400"></div>
        <div className="tobbe p-5 bg-red-400"></div>
        <div className="ebbot p-5 bg-red-400"></div>
        <div className="ebbot p-5 bg-red-400"></div>
        <div className="ebbot p-5 bg-red-400"></div>
        <div className="tobias p-5 bg-red-400"></div>       
        <div className="tobias p-5 bg-red-400"></div>
        <div className="tobias p-5 bg-red-400"></div>
    </div>

}
export default Box;     