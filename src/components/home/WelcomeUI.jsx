import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from 'react';



const WelcomeUI = () => {

    gsap.registerPlugin(useGSAP);

    const welcomeText = useRef();
    const paraText01 = useRef();
    const paraText02 = useRef();
    useGSAP(
        () => {
            let tl = gsap.timeline();
            tl.from(welcomeText.current, {
                y: 100,
                opacity: 0,
                duration: 1.5,
                ease: "power4.out",
            });
            tl.from(paraText01.current, {
                y: 100,
                opacity: 0,
                duration: 1,
                ease: "power4.out",
            });
            tl.to('.welcomeMSG', {
                opacity: 0,
                display: 'none',
                delay: .5,
                duration: .8,
                ease: "power4.out",
            });
            tl.to('.introMSG', {
                display: 'block',
                duration: 0,
            });
            tl.from(paraText02.current, {
                y: 100,
                opacity: 0,
                duration: 2,
                ease: "power4.out",
            })

        },
        // { scope: container }
    );



    return (
        <div className="w-4/5 lg:w-1/2 h-2/3 rounded bg-[#242424] flex flex-col justify-center items-center gap-y-8 p-2">
            <div id="loader-content" className="text-center">
                <div className="welcomeMSG">
                    <b className="text-3xl sm:text-5xl text-[#18E2CA] font-bold tracking-wide px-2 pt-6 pb-2 block" ref={welcomeText}>Welcome To EnviroPulse</b>
                    <p className="pt-2 px-2 text-md sm:text-lg lg:text-xl font-medium" ref={paraText01}>Smart Weather Insights and Solutions</p>
                </div>
                <div className="introMSG hidden">
                    <p className="text-md sm:text-xl lg:text-2xl px-2 font-medium " ref={paraText02}>Real Time Weather Insights <br />
                        And <br />
                        Personalized Recommendations
                        For Healing The Environment</p>
                </div>
            </div>
        </div>
    )
}

export default WelcomeUI;