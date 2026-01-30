const GameCard = ({opponent, date, time, location, ticketLink, image}) => {
    return(
        <article className = 'game-card'>
            <div className = 'card-image'>
                <img
                    src = {image || 'proj1-BrianRibeiro2021/communityboard/src/components/gamelist.jsx'}
                    alt = {'Miami heat vs ${opponent}'}
                    />
            </div>
            <div className = 'card-content'>
                <h3>vs. {opponent}</h3>
                <p className = 'game-info'>
                    <strong> {date}</strong> at {time}
                </p>
                <p className = 'game-location'> {location}</p>

                <a
                    href = {ticketLink}
                    target = '_blank'
                    rel = 'noopener noreferrer'
                    className = 'ticket-button'
                >
                    Buy tickets
                    
                </a>
            </div> 
        </article>
    )
}

export default GameCard;