import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const Agence = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);

  const imagesArray = [
    "https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7",
    "https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64",
    "https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991",
    "https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2",
    "https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6",
    "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a",
    "https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847",
    "https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6"
  ];

  useGSAP(() => {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: "top 27%",
        end: "top -100%",
        scrub: 1,
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: "transform",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          const arrayIndex = Math.floor(
            elem.progress * (imagesArray.length - 1)
          );
          imageRef.current.src = imagesArray[arrayIndex];
        },
      },
    });
  });

  return (
    <div className="parent">
      <div id="page1" className="py-1 min-h-screen relative">
        
        {/* IMAGE */}
        <div
          ref={imageDivRef}
          className="
            absolute 
            left-1/2 -translate-x-1/2
            sm:left-[50%] 
            md:left-[35vw] md:translate-x-0
            top-25 md:top-96
            w-[60vw] sm:w-[40vw] md:w-[20vw] lg:w-[15vw]
            h-[80vw] sm:h-[55vw] md:h-[26vw] lg:h-[20vw]
            overflow-hidden
          "
        >
          <img
            ref={imageRef}
            className="rounded-3xl h-full w-full object-cover"
            src={imagesArray[0]}
            alt=""
          />
        </div>

        {/* CONTENT */}
        <div className="relative px-4 md:px-0">
          <h1
            className="
              text-[26vw]
              sm:text-[22vw]
              md:text-[20vw]
              leading-[22vw]
              sm:leading-[18vw]
              md:leading-[15vw]
              text-center
              pt-32 md:pt-100
              font-semibold
            "
          >
            SEVEN7Y <br /> TWO
          </h1>

          <div className="flex justify-center md:justify-end mt-8 font-semibold">
            <p
              className="
                text-xl
                sm:text-2xl
                md:text-4xl
                lg:text-6xl
                w-full
                md:w-[60%]
              "
            >
              We’re inquisitive and open-minded, and we make sure creativity
              crowds out ego from every corner. A brand is a living thing, with
              values, a personality and a story. If we ignore that, we can
              achieve short-term success, but not influence that goes the
              distance. We bring that perspective to every brand story we help
              tell.
            </p>
          </div>
        </div>
      </div>

      
    </div>
  );
};
