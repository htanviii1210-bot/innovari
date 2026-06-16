import profile from './assets/hearts.png'


function Card(){
    return(
        <div className="Card">
            <img className="card-img" src={profile} alt="profile picture"></img>
            <h2 className="card-title">Hello</h2>
            <p className="card-text">My name is Tanvi Hegde!</p>
        </div>
    );
}
export default Card