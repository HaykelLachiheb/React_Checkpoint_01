import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";
import products from "./product";

import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function App() {
  let MyName = "Haykel";

  return (
    <div
      className="d-flex flex-column align-items-center"
      style={{
        minHeight: '100vh',
        backgroundColor: '#f8f9fa',
        padding: '60px 20px',
      }}
    >
      {/* Title */}
      <h1
        className="text-white mb-5 px-4 py-3 rounded shadow"
        style={{
          backgroundColor: '#6f42c1',
          fontSize: '48px',
        }}
      >
        Our Products List
      </h1>

      {/* Cards Container */}
      <div
        className="d-flex flex-wrap justify-content-center gap-4"
        style={{ maxWidth: '1200px' }}
      >
        {products.map((product, index) => (
          <Card
            key={index}
            className="shadow-sm border-0"
            style={{
              width: '18rem',
              borderRadius: '10px',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            }}
          >
            <Card.Img variant="top" src={product.image} />
            <Card.Body>
              <Card.Title>{product.name}</Card.Title>
              <Card.Text>{product.description}</Card.Text>
              <Card.Text>
                <strong>${product.price}</strong>
              </Card.Text>
              <Button variant="primary" className="w-100">
                Buy Now
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* Footer Greeting */}
      <h1
        className="mt-5 text-white px-4 py-2 rounded shadow"
        style={{
          backgroundColor: '#6f42c1',
          fontSize: '40px',
        }}
      >
        Hello, {MyName ? MyName : "There"} !
      </h1>

      {MyName && (
        <div className="mt-3">
          <img
            src="https://images.emojiterra.com/microsoft/fluent-emoji/15.1/1024px/1f197_color.png"
            alt="External"
            width="50"
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
          />
        </div>
      )}
    </div>
  );
}

export default App;
