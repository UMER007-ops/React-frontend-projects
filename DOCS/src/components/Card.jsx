import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import {motion} from "framer-motion"

function Card({ coolie, reference }) {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale: 1.2}} dragElastic={0.2} className='relative w-60 h-72 rounded-[45px] bg-zinc-900/90 text-white flex-shrink-0 px-8 py-10 overflow-hidden'>
        <FaRegFileAlt />
        <p className='text-sm leading-tight mt-5 font-semibold'>{coolie.desc}</p>
        <footer className='footer absolute bottom-0 w-full left-0'>
            <div className='flex items-center justify-between px-8 py-3 mb-3'>
                <h5>{coolie.filesize}</h5>
                <span className='w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center'>
                    {coolie.close ? <IoClose /> : <MdOutlineFileDownload size="7em" color='#fff' />}
                    
                </span>
            </div>
            {coolie.tag.isOpen &&
            (
                <div className={`tag w-full py-4 ${coolie.tag.tagColor === "blue" ? "bg-blue-400" : "bg-green-400"} flex items-center justify-center`}>
                    <h3 className='text-sm font-semibold'>{coolie.tag.tagTitle}</h3>
                </div>
            )}
        </footer>
    </motion.div>
  )
}

export default Card
