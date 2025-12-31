import { Link } from "react-router-dom"

export const HomeBottomText = () => {
    return (
        <div className="text-white flex items-center justify-center gap-5 mb-5 ">
            <Link className="text-[6vw] font-semibold leading-[6vw] uppercase border-4 border-white px-5  rounded-full hover:border-yellow-300 hover:text-yellow-300" to="/projects"> Projects </Link>
           <Link  className="text-[6vw] font-semibold leading-[6vw] uppercase border-4 border-white px-5 rounded-full hover:border-yellow-300 hover:text-yellow-300" to="/agency"> Agency </Link>
        </div>
    )
}   