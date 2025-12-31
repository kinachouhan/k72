import { useGSAP } from "@gsap/react"
import { useRef } from "react"
import gsap from "gsap"
import { useContext } from "react"
import { navbarContext } from "../../context/NavContext"


export const FullScreenNav = () => {

    const fullNavLinkRef = useRef(null)
    const fullScreenRef = useRef(null)
    const { navOpen, setNavOpen } = useContext(navbarContext)
    console.log(navOpen)

    function gsapAnimation() {
        const tl = gsap.timeline()
        tl.to(".fullScreenNav", { display: "block" })

        tl.to(".stairing", { delay: 0.1, height: "100%", stagger: { amount: -0.2 } })

        tl.to(".link", { opacity: 1, rotateX: 0, stagger: { amount: 0.2 } })

        tl.to(".navLink", { opacity: 1 })
    }

    function gsapAnimationReverse() {

        const tl = gsap.timeline()
        tl.to(".link", { opacity: 0, rotateX: 90, stagger: { amount: 0.1 } })
        tl.to(".stairing", { height: 0, stagger: { amount: 0.1 } })
        tl.to(".navLink", { opacity: 0 })
        tl.to(".fullScreenNav", { display: "none", })
    }

    useGSAP(() => { if (navOpen) { gsapAnimation() } else { gsapAnimationReverse() } }, [navOpen]);

    return (

        <div ref={fullScreenRef} className="fullScreenNav h-screen w-full absolute bg-black text-white z-50">
            <div className='h-screen w-full fixed'> <div className='h-full flex w-full '>
                <div className='stairing h-full w-1/5 bg-black'></div>
                <div className='stairing h-full w-1/5 bg-black '></div>
                <div className='stairing h-full w-1/5 bg-black '></div>
                <div className='stairing h-full w-1/5 bg-black'></div>
                <div className='stairing h-full w-1/5 bg-black'></div>
            </div>
            </div>
            <div ref={fullNavLinkRef} className="relative">
                <div className="navLink flex items-start justify-between p-5">
                    <div className="w-30 p-4 "> <svg className="" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44"> <path fill="white" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path> </svg> </div>
                    <div onClick={() => setNavOpen(false)} className="relative h-40 w-30 ">
                        <div className="w-1 cusror-pointer h-full bg-white -rotate-45 origin-top absolute"></div> <div className="w-1 cursor-pointer h-full bg-white right-0 rotate-45 origin-top absolute"></div> </div> </div>
                <div className="py-30">
                    <div className="link border-t-1 border-white relative link">
                        <h1 className="text-[9vw] text-center leading-[8vw] font-semibold">WORK</h1>
                        <div className="move-link absolute flex top-0 bg-yellow-300 text-black" >
                            <div className="flex items-center moveX">
                                <h2 className=" whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">SEE EVERYTHING</h2> <img className="h-25 shrink-0 w-60 object-cover rounded-full" src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" />
                                <h2 className="whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">SEE EVERYTHING</h2>
                                <img className="h-30 shrink-0 w-60 rounded-full" src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" /> </div>
                            <div className="flex items-center moveX">
                                <h2 className=" whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">SEE EVERYTHING</h2> <img className="h-25 shrink-0 w-60 object-cover rounded-full" src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" /> <h2 className="whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">SEE EVERYTHING</h2>
                                <img className="h-30 shrink-0 w-60 rounded-full" src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" /> </div>
                        </div>
                    </div>
                    <div className="link border-t-1 border-white relative link">
                        <h1 className="text-[9vw] text-center leading-[8vw] font-semibold">AGENCY</h1>
                        <div className="move-link absolute flex top-0 bg-yellow-300 text-black" >
                            <div className="flex items-center moveX">
                                <h2 className=" whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">KNOW US</h2>
                                <img className="h-25 shrink-0 w-60 object-cover rounded-full" src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" /> <h2 className="whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">KNOW US</h2> <img className="h-30 shrink-0 w-60 rounded-full" src="https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991" /> </div>
                            <div className="flex items-center moveX">
                                <h2 className=" whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">KNOW US</h2>
                                <img className="h-25 shrink-0 w-60 object-cover rounded-full" src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" /> <h2 className="whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">KNOW US</h2>
                                <img className="h-30 shrink-0 w-60 rounded-full" src="https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991" /> </div>
                        </div>
                    </div>
                    <div className="link border-t-1 border-white relative link">
                        <h1 className="text-[9vw] text-center leading-[8vw] font-semibold">CONTACT</h1>
                        <div className="move-link absolute flex top-0 bg-yellow-300 text-black" >
                            <div className="flex items-center moveX">
                                <h2 className=" whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">SEND US A FAX</h2> <span className="text-black text-[80px]">❤️</span>
                                <h2 className="whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">SEND US A FAX</h2> <span className="text-black text-[80px]">❤️</span>
                            </div> <div className="flex items-center moveX">
                                <h2 className=" whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">SEND US A FAX</h2> <span className="text-black text-[80px]">❤️</span>
                                <h2 className="whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">SEND US A FAX</h2> <span className="text-black text-[80px]">❤️</span>
                            </div> </div> </div> <div className="link border-y-1 border-white relative link">
                        <h1 className="text-[9vw] text-center leading-[8vw] font-semibold">BLOG</h1>
                        <div className="move-link absolute flex top-0 bg-yellow-300 text-black" >
                            <div className="flex items-center moveX">
                                <h2 className=" whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">READ ARTICLES</h2> <img className="h-25 shrink-0 w-60 object-cover rounded-full" src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a" />
                                <h2 className="whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">READ ARTICLES</h2> <img className="h-30 shrink-0 w-60 rounded-full" src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&h=290&s=4f8134f04fe18db7382b99cec63c95f5" /> </div>
                            <div className="flex items-center moveX">
                                <h2 className=" whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">READ ARTICLES</h2> <img className="h-25 shrink-0 w-60 object-cover rounded-full" src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a" />
                                <h2 className="whitespace-nowrap text-[9vw] leading-[8vw] text-center font-semibold">READ ARTICLES</h2> <img className="h-30 shrink-0 w-60 rounded-full" src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&h=290&s=4f8134f04fe18db7382b99cec63c95f5" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}