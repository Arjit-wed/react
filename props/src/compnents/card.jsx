import React from 'react'

const Card = (props) => {
     

  return (
   <div className="card">
        <img src={props.img}  />
      <h1>{props.user}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat, veritatis.</p>
      <button>View Now</button>
     </div>
  )
}

export default Card