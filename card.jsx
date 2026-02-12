export default function Card(props) {
  return (
    
    <div className="card" >
      <img src={props.img} alt="Dress Image" className="card-img" />

      <div className="card-content">
        <h3 className="title">{props.title}</h3>
        <p className="price">₹{props.price}</p>
        <button className="btn">Buy Now</button>
      </div>
    </div>

  );
}
