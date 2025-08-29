import { Link } from 'react-router-dom'
import Data from '../data/Data'
const Desktop = () => {
//const logo = {
   // name: "Wolf",
    //color : "#66FF66",
    //text: "Wolf Logo",
    //src: "https://png.pngtree.com/png-clipart/20190611/original/pngtree-wolf-logo-png-image_2306634.jpg",
//}

  return (
    <div>
         <div className="lg:flex lg:justify-between lg:items-center lg:max-w-6xl lg:mx-auto hidden  ">
                <Link to='/' className="flex items-center gap-2">
                    <img src={Data.src} alt={Data.name} className="h-8 w-8 rounded-full" />
                    <span className=" p-1 pr-2 text-green-700 font-bold">{Data.text}</span>
                </Link>
                <div>
                    <ul className="flex gap-6">
                        
                        <li className=" p-1 px-2 rounded-sm text-md hover:bg-green-700 hover:text-white"><Link to="/">Home</Link></li>
                        <li className=" p-1 px-2 rounded-sm text-md hover:bg-green-700 hover:text-white"><Link to='/projects'>Projects</Link></li>
                        <li className=" p-1 px-2 rounded-sm text-md hover:bg-green-700 hover:text-white"><Link to="/about">About</Link></li>
                        <li className=" p-1 px-2 rounded-sm text-md hover:bg-green-700 hover:text-white"><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>
                <h1 className="p-1 px-2 rounded-sm text-md hover:bg-green-700 hover:text-white border border-green-700 shadow-sm shadow-green-500 font-semibold cursor-pointer">Get Started</h1>
                 </div>
    </div>
  )
}

export default Desktop