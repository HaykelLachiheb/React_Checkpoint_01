import products from "./product"

function Price() {
  return (
   
    <div style={{border:'1px solid red', width:'50%', margin : "auto", marginTop : "150px"}}>

    {products.map(function (product,index){

        return <p> Product {index+1} Price : {product.price}</p>

    })}


</div>

    
  )
}

export default Price;