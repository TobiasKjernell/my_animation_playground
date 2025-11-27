'use client'
import bear from '@/public/bear.png'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import { useRef } from 'react';
const LandingPageAnimation = () => {
    const page = useRef(null)
    const bearLogo = useRef(null)
    const ring = useRef(null)
    useGSAP(() => {
        gsap.timeline()
            .to(bearLogo.current, { opacity: '100%', duration: 2 })
            .to(ring.current, { borderWidth: '10', duration: 1, ease: 'linear', })
            .to('.asi', { stagger: 1, opacity: '100%', onComplete: () => { } })
            .to(page, {x:1000, duration: 1})
    })

    return (
        <div ref={page} className="bg-[#161f32] h-screen w-screen z-10 fixed">
            <div className='absolute h-full right-[50%] translate-x-[50%]'>
                <div ref={ring} className='rounded-full border-0 mt-10 absolute h-[500px] w-[500px]'>
                    <Image ref={bearLogo} src={bear} alt='bear' className='h-[600px] w-auto opacity-0' />
                </div>
                <div className=' flex flex-col justify-center items-center'>
                    <h2 className='text-7xl asi opacity-0'>Polarbear </h2>
                    <h2 className='text-7xl asi opacity-0'>Sandbox</h2>
                    <h2 className='text-7xl asi opacity-0'>Production</h2>
                </div>
            </div>
        </div>
    )
}

export default LandingPageAnimation;            