import React from 'react'

function Background() {
  return (
    <div>
        <div className='fixed z-[2] w-full h-screen'>
            <nav className='absolute top-[5%] w-full py-8 flex justify-center text-zinc-600 text-xl font-semibold'>Documents</nav>
            <h1 className='absolute text-[13vw] top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] leading-none tracking-tighter font-semibold text-zinc-900'>Docs.</h1>
        </div>  
    </div>
  )
}

export default Background
