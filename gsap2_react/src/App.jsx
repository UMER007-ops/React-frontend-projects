import { useGSAP} from '@gsap/react'
import { gsap } from 'gsap';
import React, { useRef, useState } from 'react'

const App = () => {

  const containerRef = useRef()

  const boxRef = useRef()

  const { contextSafe } = useGSAP()

  const [animCircle, setanimCircle] = useState(0)

  const random = gsap.utils.random(-500,500,10)

  useGSAP(() => {
    gsap.from('.box', {
      rotate: 360,
      scale: 0,
      duration: 1,
      opacity: 0,
      delay: 0.5,
      
    })

  }, {scope: containerRef})

  useGSAP(()=>{         // use gsap do memory management itself
    gsap.to(".circle",{
      x: animCircle,
      duration:0.5,

    })
  },[animCircle])

  // in case we use simple gsap the we will have to use contextsafe with it to manage memory explicitly

  const rotateBox = contextSafe (function () {
    gsap.to(boxRef.current, {
      rotate: 360,
      duration: 1
    })
  })

  return (
    <main>
      <button onClick={()=>{
        setanimCircle(random)
      }}>Animate</button>

      <div ref={containerRef} className="container">
        <div className="circle"></div>
        <div className="box"></div>
      </div>

      <div className="container1">
        <div className="circle"></div>
        <div onClick={rotateBox} ref={boxRef} className="box"></div>
      </div>
    </main>
  )
}

export default App

