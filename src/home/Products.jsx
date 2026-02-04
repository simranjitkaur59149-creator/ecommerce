import { useEffect, useState } from "react";
import "./products.css"
import "../Cart/cart.css"
import { Link } from "react-router-dom";
// import product from "./ProductList";
export default function Products(){
    const [products,setProducts]=useState([])
    useEffect(() => {
  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    
    .then(data => setProducts(data));
}, []);
 if(products.length===0)return <h2 className="loader"></h2>
    return(<>

    <h1 style={{textAlign:"center"}}> Shop Now</h1>
   
       <div className="cardbox"> {products.map((p)=>(
     
        <Link to={`/product/${p.id}`}key={p.id} className="cards" >
          <img src={p.image} alt={p.title} width="130" height="160" style={{margin:"0 auto"}}/>
          <h4>{p.title}</h4>
          <h3>Price : ${p.price}</h3>
          <h5>Rating: <span style={{backgroundColor:p.rating.rate<3?"red":"green",padding:"3px",borderRadius:"15px",color:"white"}}>{p.rating.rate}</span> </h5>

        </Link>
        

    ))}</div> 


    </>)
}


