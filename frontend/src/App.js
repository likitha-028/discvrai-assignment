import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [summary, setSummary] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const askAI = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query })
    });

    const data = await res.json();

    setSummary(data.summary);

    fetch("http://127.0.0.1:8000/api/products")
      .then(res => res.json())
      .then(all =>
        setProducts(all.filter(p => data.productIds.includes(p.id)))
      );
  };

  return (
    <>
      <h1>Product Discovery</h1>

      <div className="search-box">
        <input
          placeholder="Ask like: budget laptop"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button onClick={askAI}>Ask</button>
      </div>

      {summary && <p style={{ textAlign: "center" }}>AI: {summary}</p>}

      <div className="products">
        {products.map(p => (
          <div className="card" key={p.id}>
            <img
              src={`http://127.0.0.1:8000${p.image}`}
              alt={p.name}
              className="product-img"
            />
            <h3>{p.name}</h3>
            <p>{p.category}</p>
            <p className="price">₹{p.price}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;