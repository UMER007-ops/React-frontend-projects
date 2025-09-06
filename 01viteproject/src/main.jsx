import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

const anotheruser = " khan sahab"

// we cannot write if else inside the react element because it is an evaluated expression

const reactElement = React.createElement(
  'a',
  {
    href: 'https://www.google.com',
    target: '_blank',
  },
  'click to visit google',
  anotheruser
)

createRoot(document.getElementById('root'))
.render(
    // uncomment any one of the below at a time

    reactElement
    // <App/>

)
