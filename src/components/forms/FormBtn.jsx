import { forwardRef } from "react";

const FormBtn = forwardRef(function FormBtn({ label, className, ...props }, ref) {

    return (
        <div className={`w-full mt-4 ${className}`}>
            <button ref={ref} className="bg-[#18e2ca] text-white text-base font-semibold tracking-wide rounded-md w-full h-10 hover:bg-[#2ed1be] transition-transform p-1 disabled:bg-[#18e2ca]/50" {...props}>{label || "Save"}</button>
        </div>
    )
});

export default FormBtn