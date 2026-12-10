import React from 'react'

function Navbar(props) {
  return (
    <div className="department-card">
      <img src={props.image} alt={props.course} />

      <h2>{props.course}</h2>

      <button>Explore Department</button>
    </div>
  )
}

export default Navbar