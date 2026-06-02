import React from 'react'

const Card = (props) => {
    return (
        <div className="card">
            <div>
                <div className="top">
                    <h3 className="status">{props.status}</h3>
                    <h3 className="pay">{props.pay}</h3>
                </div>
                <div className="profile">
                    <img src={props.image} alt="Hero" />
                    <div className="profile-info">
                        <h2>{props.name}</h2>
                        <p>{props.position}</p>
                    </div>
                </div>
                <div className="tags">
                    {props.tags.map((tag, index) => (
                        <h4 key={index}>{tag}</h4>
                    ))}
                </div>
                <div className="profile-text">
                    <p>{props.description}</p>
                </div>
            </div>
            <div className="bottom">
                <button>Apply Now</button>
            </div>
        </div>
    )
}

export default Card