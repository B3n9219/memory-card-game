import "/src/styles/Scoreboard.css"

export default function Card({score, bestScore}) {
    return (
        <div className="scoreboard">
            <p>Score: {score}</p>
            <p>Best Score: {bestScore}</p>
        </div>
    )
}