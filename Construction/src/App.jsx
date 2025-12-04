import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header.jsx'
import TextType from './components/TextType.jsx'
import Landing from './components/Landing.jsx'
import Details from './components/Details.jsx'
import Intro from './components/Intro.jsx'
import Section3 from './components/Section3.jsx'
import OurWork from './components/OurWork.jsx'
import Form from './components/Form.jsx'

function App() {

  return (
    <>
      <Header/>
      <Landing/>
      <Details/>
      <Intro/>
      <Section3/>
      <OurWork/>
      <Form/>

    </>
  )
}

export default App
