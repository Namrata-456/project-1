import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductSection from "../components/ProductSection";
import CartDrawer from "../components/CartDrawer";

export default function Home() {
  const [cart, setCart] = useState([]);
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});

  // ✅ Fetch products from API
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((res) => {
        // Group by category
        const grouped = {};
        res.products.forEach((p) => {
          if (!grouped[p.category]) {
            grouped[p.category] = [];
          }
          grouped[p.category].push(p);
        });
        setData(grouped);
      });
  }, []);

  const addToCart = (p) => {
    const exist = cart.find((i) => i.id === p.id);
    if (exist) {
      setCart(cart.map((i) =>
        i.id === p.id ? { ...i, qty: i.qty + 1 } : i
      ));
    } else {
      setCart([...cart, { ...p, qty: 1 }]);
    }
  };

  const total = cart.reduce((t, i) => t + i.price * i.qty, 0);
  const count = cart.reduce((t, i) => t + i.qty, 0);

  return (
    <>
      <Navbar count={count} openCart={() => setOpen(true)} />

      {/* ✅ Dynamic categories */}
      {Object.keys(data).map((cat) => (
        <ProductSection
          key={cat}
          title={cat.toUpperCase()}
          products={data[cat]}
          addToCart={addToCart}
        />
      ))}

      <CartDrawer open={open} setOpen={setOpen} cart={cart} total={total} />
    </>
  );
}