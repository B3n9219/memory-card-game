export default function Card({id, name, imageUrl}) {
    return (
        <div className="card">
            <img src={imageUrl} alt=""/>
            <h2>{name}</h2>
        </div>
    )
}