'use client'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

const Cards = () => {
    gsap.registerPlugin(ScrollTrigger)
    const triggerPoint = useRef(null);
    useGSAP(() => {
        gsap.timeline({
            scrollTrigger: {
                trigger: triggerPoint.current,
                scrub: true,
                markers: false,
                pin:true,
                start: 'center center'
            }
        }
        ).
            to('.paperOne', { rotate: '-12deg', top: '50%', translateY:'-50%',duration: 2 }).
            to('.paperTwo', { top: '50%', translateY:'-50%', duration: 2 }).
            to('.paperThree', { top: '50%', translateY:'-50%', rotate: '-12deg', x: 100, duration: 2 })
    })
    return (<>
        <div ref={triggerPoint} className="bg-[#161f32] h-screen overflow-hidden relative">
            <div className="w-[700px] paperOne h-[800] bg-gray-600 mb-10 shadow-2xl absolute top-[-600px] left-[50%] translate-x-[-50%] rotate-12"></div>
            <div className="w-[700px] paperTwo h-[800] bg-amber-600 mb-10 shadow-2xl absolute top-[-700px] left-[50%] translate-x-[-50%] rotate-6"></div>
            <div className="w-[700px] paperThree h-[800] bg-red-600 mb-10 shadow-2xl absolute top-[-750px] left-[50%] translate-x-[-50%]"></div>
        </div>
        <div className="h-dvh"></div>
    </>
    )       
}

export default Cards;