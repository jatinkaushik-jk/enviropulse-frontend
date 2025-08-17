import Typed from "typed.js";
import { useEffect, useRef } from "react";

const IllustrationPart = () => {

    const typedEl = useRef(null);

    useEffect(() => {
        const typed = new Typed(typedEl.current, {
            strings: ["78% of marine mammals are at risk of choking on plastic", "We are losing 1.2 trillion tons of ice each year", "A glass bottle can take up to 1 million years to decompose.", "Around 27,000 trees are cut down each day "], // Strings to display
            // Speed settings, try diffrent values untill you get good results
            startDelay: 500,
            typeSpeed: 20,
            backSpeed: 20,
            backDelay: 2000,
            smartBackspace: false,
            fadeOut: true,
            fadeOutClass: 'typed-fade-out',
            fadeOutDelay: 500,
            loop: true,
            showCursor: false,
        });

        // Destropying
        return () => {
            typed.destroy();
        };
    }, []);

    return (
        <div className="bg-[#e1f7f5] w-full lg:w-1/2 flex flex-col items-center justify-between">
            <div className="logo p-3 pr-5 absolute top-0 right-0"><img src="./Logo.svg" alt="Logo" className="w-14" /></div>
            <div ref={typedEl} className="typedContent my-28 text-2xl text-[#242424] font-semibold min-h-24 w-1/2 p-2"></div>
            <div className="w-full flex flex-row justify-center items-center"><img src="./src/assets/environment05.svg" alt="Weather-illustration" className="w-[60%]" /></div>
        </div>
    )
}

export default IllustrationPart