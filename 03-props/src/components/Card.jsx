import React from 'react'

const Card = (props) => { 
    return (
        <div className="card">
            {<img src={props.img} alt="Card Image" />}
            <h2>{props.user},{props.age}</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <button>Click Me</button>
        </div>
    )
}

export default Card