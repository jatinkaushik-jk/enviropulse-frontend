import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const Loader = () => {
    gsap.registerPlugin(useGSAP);
    const loader = useRef();

    useGSAP(() => {
        gsap.from(loader.current, {
            opacity: 0,
            duration: 1,
            ease: 'power4.out',
        })
    });
    return (
        <div id="loder" ref={loader} className="w-56 sm:w-64 lg:w-72 h-40 relative overflow-hidden">
            <span className="w-4/5 h-[42%] sm:h-[46%] rounded-full bg-white absolute bottom-3 left-[18%] z-[0] animate-loadRight">
            </span>
            <img src=".\src\assets\cloud.svg" alt="loading.." className="absolute w-full h-full z-[2] object-contain object-bottom" />
        </div>
    )
}

export default Loader