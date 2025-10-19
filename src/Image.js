import products from "./product"

function Image() {
  return (
   
    <div style={{border:'1px solid red', width:'50%', margin : "auto", marginTop : "150px "}}>

    {products.map(function (product,index){

        return <img src={product.image} alt="MyImage" width="200" />

    })}


</div>

    
  )
}

export default Image;