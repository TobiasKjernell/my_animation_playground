'use client'

import { useTextScroller } from "@/app/hooks/useTextScroller";

const TextTriggers = () => {


    const lines = { text: "Welcome to the website. If you're here, you're likely looking to find random words. Random Word Generator is the perfect tool to help you do this. While this tool isn't a word creator, it is a word generator that will generate random words for a variety of activities or uses. Even better, it allows you to adjust the parameters of the random words to best fit your needs. Welcome to the website. If you're here, you're likely looking to find random words. Random Word Generator is the perfect tool to help you do this. While this tool isn't a word creator, it is a word generator that will generate random words for a variety of activities or uses. Even better, it allows you to adjust the parameters of the random words to best fit your needs." };
    const { wrapperRef } = useTextScroller();

    return (
        <div>
            <div className="color">scroll</div>
            <div ref={wrapperRef} className="textRevealWrapper border border-amber-400 border-l-0 border-r-0 shadow-2xl">
                <p>ANOTHER TEXT SHIT</p>
                <div className="text">

                    <p className="ebbot">{lines.text}</p>

                </div>
            </div>
            <div className="bg-[#161f32] border-b-2 "></div>   
        </div>
    )       

}
export default TextTriggers;     