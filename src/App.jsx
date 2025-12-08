import { useState } from 'react'

function App() {

  const productList = [
    {
      name: "Apple",
      price: 120,
      description: "Fresh and juicy red apples"
    },
    {
      name: "Mango",
      price: 150,
      description: "Sweet ripe alphonso mangoes"
    },
    {
      name: "Strawberry",
      price: 200,
      description: "Fresh organic strawberries"
    }
  ];

  return (
    <>
      <h2>Product List</h2>

      {productList.map((item, index) => (
        <div key={index}>
          <h3>{item.name}</h3>
          <p>Price: ₹{item.price}</p>
          <p>Description: {item.description}</p>
          <br></br>
        </div>
      ))}

    </>
  )
}

export default App
