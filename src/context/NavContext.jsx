import { createContext , useState } from "react"


export const navbarContext = createContext()


export const NavContext = ({ children }) => {

    const [navOpen, setNavOpen] = useState(false)
    return (
        <div>
            <navbarContext.Provider value={{navOpen, setNavOpen}}>

                {children}
            </navbarContext.Provider>
        </div>
    )
}