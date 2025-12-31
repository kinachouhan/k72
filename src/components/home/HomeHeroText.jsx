import { Video } from "./Video"

export const HomeHeroText = () => {
    return (
        <div className="text-white uppercase flex flex-col items-center justify-center">
            <div className="text-[10vw] leading-[9vw] flex items-center justify-center">The spark for</div>
            <div className="text-[10vw] leading-[9vw] flex items-center justify-center">all <div className="h-[7vw] w-[16vw] rounded-full overflow-hidden"><Video/></div> things</div>
            <div className="text-[10vw] leading-[9vw] flex items-center justify-center">creative</div> 
        </div>
    )
}