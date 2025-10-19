import products from "./product"

function Name() {
  return (
   
    <div style={{border:'1px solid red', width:'50%', margin : "auto", marginTop : "150px"}}>

    {products.map(function (product,index){

        return <p> Product {index+1} Name : {product.name}</p>

    })}


</div>

    
  )
}

export default Name;