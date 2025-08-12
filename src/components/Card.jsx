import "/src/styles/Card.css"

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