// src/pages/Home.jsx
import { useEffect, useState } from "react";
import ItemCard from "../components/ItemCard.jsx";

export default function Home({ favorites, cart }) { // cartを追加
  const [data, setData] = useState({ items: [] });

  useEffect(() => {
    fetch("/items.json")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div className="home">
      <div className="home__hero">
        <h2>Myshop</h2>
        <p>私のお気に入りアイテムを紹介します</p>
      </div>
      <ul className="home__list">
        {data.items.map((item) => (
          <li key={item.id}>
            {/* cartを追加 */}
            <ItemCard item={item} favorites={favorites} cart={cart} />
          </li>
        ))}
      </ul>
    </div>
  );
}