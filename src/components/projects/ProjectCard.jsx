export const ProjectCard = ({images})=>{
     return(
        <>
                    <div className="group w-1/2 h-full relative hover:rounded-[50px] overflow-hidden  ">
                        <img className="h-full object-cover w-full " src={images.image1}/>
                        <div className="opacity-0 group-hover:opacity-100 absolute h-full w-full top-0 left-0 bg-black/10 flex items-center justify-center ">
                            <h2 className="text-4xl font-semibold border-3 text-white text-center border-white rounded-full px-2">VIEW PROJECT</h2>
                        </div>
                    </div>

                    <div className="group w-1/2 h-full relative hover:rounded-[50px] overflow-hidden  ">
                        <img className="h-full object-cover w-full " src={images.image2} />
                        <div className="opacity-0 group-hover:opacity-100 absolute h-full w-full top-0 left-0 bg-black/10 flex items-center justify-center ">
                            <h2 className="text-4xl font-semibold border-3 text-white text-center border-white rounded-full px-2">VIEW PROJECT</h2>
                        </div>
                    </div>


                </>
     )
}