import React from 'react';
import { Card, Container } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './image';   // ← Must be capital "I"

// Provide your first name here
const firstName = "Max";

function App() {
  return (
    <div className="app-container">
      <Container>
        {/* Creative Header */}
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{ 
            fontSize: '3.2rem', 
            fontWeight: 800, 
            background: 'linear-gradient(90deg, #00d4ff, #00b894)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '10px',
            letterSpacing: '-2px'
          }}>
            ✨ Aether Collection ✨
          </h1>
          <p style={{ 
            color: '#a0a0a0', 
            fontSize: '1.2rem',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            Discover innovative products designed for the modern era
          </p>
        </div>

        {/* Product Card using react-bootstrap */}
        <Card className="product-card mx-auto" style={{ maxWidth: '480px' }}>
          {/* Product Image Component */}
          <Image />
          
          <Card.Body className="card-body-custom">
            {/* Name Component */}
            <Name />
            
            {/* Price Component */}
            <Price />
            
            {/* Description Component */}
            <Description />
          </Card.Body>
        </Card>

        {/* Greeting Message */}
        <div className="greeting">
          {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
        </div>

        {/* Display image only if first name is provided */}
        {firstName && (
          <img 
            src="https://picsum.photos/id/1005/200/200" 
            alt={`${firstName}'s avatar`}
            className="greeting-image"
          />
        )}

        {/* Extra creative touch - footer note */}
        <div style={{ 
          textAlign: 'center', 
          marginTop: '60px', 
          color: '#666',
          fontSize: '0.9rem'
        }}>
         
        </div>
      </Container>
    </div>
  );
}

export default App;