const GameCard = ({opponent, date, time, location, infolink, image}) => {
    return(
        <article className = 'game-card'>
            <div className = 'card-image'>
                <img
                    src = {image || 'https://placehold.co/600x400?text=Heat+vs+Opponent'}
                    alt = {'Miami heat vs ${opponent}'}
                    />
            </div>
            <div className = 'card-content'>
                <h3>Miami Heat vs. {opponent}</h3>
                <p className="game-info"><strong>{date}</strong> at <strong>{time}</strong> - <strong>{location}</strong></p>
                {/*<p className="game-location">{location}</p> */}
                <a
                    href = {infolink} target = '_blank' rel = 'noopener noreferrer'>
                    <button>Learn More</button>
                    
                </a>
            </div> 
        </article>
    )
}

export default GameCard;