// src/pages/Home.jsx
import { useEffect, useState } from "react";
import ItemCard from "../components/ItemCard.jsx";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase.js";

export default function Home({ favorites, cart }) {
  // ★修正： data ではなく items に変更
  const [items, setItems] = useState([]);

  useEffect(() => {
    getDocs(collection(db, "items")).then((snapshot) => {
      setItems(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
  }, []);

  return (
    <div className="home">
      <div className="home__hero">
        <h2>亀田のMyshop</h2>
        <p>亀田のマイショップです</p>
      </div>
      <ul className="home__list">
        {/* ★修正： data.items ではなく items.map に変更 */}
        {items.map((item) => (
          <li key={item.id}>
            <ItemCard item={item} favorites={favorites} cart={cart} />
          </li>
        ))}
      </ul>
    </div>
  );
}