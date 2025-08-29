import { AiOutlineClose } from 'react-icons/ai'
import Data from '../data/Data'
import { FaAlignJustify } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { useState } from 'react'


const Mobile = () => {

const handleClick = () => setIsopen(!Isopen)

  const [Isopen, setIsopen] = useState(false)
  return (
    <div className='lg:hidden block'>
      <div className='flex justify-between w-full mx-auto'>
       <Link to='/home'><img src={Data.src} alt="" className='w-12 h-12 rounded' /></Link>
        <button onClick={handleClick}>
         {Isopen ? <AiOutlineClose size={25} color='red'/> :<FaAlignJustify size={25}/>  }
        </button>
      </div>
      {Isopen && <div className=' w-full h-69 mt-5'>
          <ul className='space-y-3' onClick={() => setIsopen(!Isopen)}>
            <li className=" p-1 px-2 rounded-sm text-md border border-green-700 hover:bg-green-700 hover:text-white text-center font-bold text-2xl font-serif"><Link to="/home">Home</Link></li>
            <li className=" p-1 px-2 rounded-sm text-md border border-green-700 hover:bg-green-700 hover:text-white text-center font-bold text-2xl font-serif"><Link to="/projects">Projects</Link></li>
            <li className=" p-1 px-2 rounded-sm text-md border border-green-700 hover:bg-green-700 hover:text-white text-center font-bold text-2xl font-serif"><Link to="/about">About</Link></li>
            <li className=" p-1 px-2 rounded-sm text-md border border-green-700 hover:bg-green-700 hover:text-white text-center font-bold text-2xl font-serif"><Link to="/contact">Contact</Link></li>
          </ul>
       <h1 className="p-1 px-2 rounded-sm text-md mt-3 text-center hover:bg-green-700 hover:text-white border border-green-700 shadow-sm shadow-green-500 font-semibold cursor-pointer">Get Started</h1>
      </div> }
      
    </div>
  )
}

export default Mobile

// 