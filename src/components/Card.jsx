import "/src/styles/Card.css"
import {useState} from 'react'


export default function Card({id, name, imageUrl, cardChosen}) {
    return (
        <div className="card" onClick={() => cardChosen(id)}>
            <div className="image-container">
                <img src={imageUrl} alt=""/>
            </div>
            <p>{name}</p>
        </div>
    )
}