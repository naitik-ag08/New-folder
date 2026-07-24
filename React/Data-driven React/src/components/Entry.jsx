export default function Entry (props){
    return (
        <article>
        <img src="{props.entry.img.src}" className="place-img" alt={props.entry.img.src} width="160px"/>
        <nav className="entry-nav">
            <div className="nav-location">
            <img src="/marker.png" className="marker" alt="marker" width="15" height="20" />
            <span className="place">{props.entry.country}</span>
            <a href="{props.entry.googleMapsLink}" className="location-link">View on Google Maps</a>
            </div>
            <h2>{props.entry.title}</h2>
            <span>{props.entry.dates}</span>
            <p>{props.entry.text}</p>
        </nav>
        </article>
    )
}