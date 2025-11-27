import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother, ScrollTrigger, SplitText } from "gsap/all";
import { useRef } from "react";

export const useTextScroller = () => {
    const wrapperRef = useRef(null);
    const smoother = useRef<ScrollSmoother | null>(null);
    gsap.registerPlugin(ScrollTrigger,SplitText);
    useGSAP(() => {

        if (wrapperRef.current) {   
            // smoother.current = ScrollSmoother.create({
            //     smooth: 1
            // })
            
            const split = new SplitText(".ebbot", {
                type: "words",   
                wordsClass: "word"
            });

            gsap
                .timeline({
                    scrollTrigger: {
                        trigger: wrapperRef.current,
                        start: "center center",
                        pin: true,
                        scrub: true,
                        markers: false,
                        anticipatePin: 0
                    }
                })
                .to(
                    split.words,
                    {
                        color: '#c7ab75',
                        stagger: 0.08
                    },
                    0
                );
        }
    })
    return { wrapperRef }
}

