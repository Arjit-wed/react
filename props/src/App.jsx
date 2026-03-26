import React from 'react'
import './App.css'
import Card from './compnents/card'
const App = () => {
  return (
     <div className="parent">
      <Card user ='Aman' age={19} img='https://tse2.mm.bing.net/th/id/OIP.mxlaF4BiHOHi7LXtwLlqeAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3' /> 
      <Card user ='Anna' age={27} img='https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.tT7UG7QNOQKvijhtgqq2lAHaE8%3Fpid%3DApi&sp=1774375274T0dccac66ef2f7cb209df9be8ff80a48357ae22aa97756a68f2243ef19bdbbb9e' /> 
      <Card user='Amar'  age={56} img='https://www.startpage.com/av/proxy-image?piurl=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.z80G0-3p2IziSbuNsQaUHAHaEW%3Fpid%3DApi&sp=1774375357T5bd14378d904a9597f09ddcb7ab81dbfabaadd83595972e7191e0d0d5bf52c38' />
     </div>
  )
}

export default App