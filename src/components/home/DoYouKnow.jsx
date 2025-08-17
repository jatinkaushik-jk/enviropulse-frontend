import { useEffect } from "react";


const DoYouKnow = () => {

    let slideContent = ["78% of marine mammals are at risk of choking on plastic", "We are losing 1.2 trillion tons of ice each year", "A glass bottle can take up to 1 million years to decompose.", "Around 27,000 trees are cut down each day "];

    useEffect(() => {

        const slides = Array.from(document.querySelectorAll('.slide'));
        let slideIndex = 1;
        slides[0].classList.remove('opacity-0');
        setInterval(() => {
            slides.forEach((slide) => {
                if (!slide.classList.contains('opacity-0')) {
                    slide.classList.add('opacity-0');
                }
            });
            slides[slideIndex].classList.remove('opacity-0');

            if (slideIndex === slides.length - 1) {
                slideIndex = 0;
            } else { slideIndex++; }

        }, 4000);

    }, [])


    return (
        <div id="doYouKnow" className="px-4 min-h-[15%] w-full">
            <div className="w-[96%] lg:h-full h-32 bg-white mx-auto grid place-content-center relative rounded-md shadow-md">
                <span className="absolute w-40 sm:w-48 h-16 top-[-18%] lg:top-[-30%] left-0 z-[5]"><img src="./src/assets/do_you_know.png" className="object-contain drop-shadow-[-3px_6px_1px_rgba(0,0,0,0.5)]" alt="Do_You_Know" /></span>
                <div>
                    {slideContent.map((slide, index) => <div key={index} className="mt-2 slide text-center font-semibold text-lg leading-6 absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] opacity-0 transition-all">{slide}</div>)}
                </div>
            </div>
        </div>
    )
}

export default DoYouKnow