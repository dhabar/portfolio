
import Desktop from "./screen/Desktop"
import Mobile from "./screen/Mobile"

 

const Navbar = () => {
    return (
        <div className="w-full shadow shadow-green-800 fixed top-0 left-0 right-0  backdrop-blur p-4 bg-bg-indigo-950 text-black bg-gradient-to-t from-blue-100 to-blue-400">
           <div>
            <Desktop/>
            <Mobile/>
           </div>
           

        </div>
    )
}

export default Navbar