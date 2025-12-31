import { useContext } from "react";
import { navbarContext } from "../../context/NavContext";

export const Navbar = () => {
  const { navOpen, setNavOpen } = useContext(navbarContext);

  return (
    <div className="fixed top-0 z-50 w-full flex items-start justify-between px-4 sm:px-6">
      
      {/* LOGO */}
      <div className="w-24 sm:w-28 md:w-30 p-3 sm:p-4">
        <svg
          className="w-full h-auto"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 103 44"
        >
          <path
            fill="white"
            d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
          />
        </svg>
      </div>

      {/* MENU BUTTON */}
      <div
        onClick={() => setNavOpen(true)}
        className="h-12 sm:h-14 md:h-15 w-40 sm:w-48 md:w-60"
      >
        <div className="h-full w-full bg-black hover:bg-yellow-300 transition-colors">
          <div className="cursor-pointer relative flex flex-col gap-2 items-end justify-center h-full px-6 sm:px-8 md:px-10">
            <div className="w-14 sm:w-16 md:w-20 h-0.5 bg-white"></div>
            <div className="w-8 sm:w-10 md:w-12 h-0.5 bg-white"></div>
          </div>
        </div>
      </div>

    </div>
  );
};
