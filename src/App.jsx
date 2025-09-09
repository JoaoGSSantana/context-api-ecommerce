import styled, { createGlobalStyle } from "styled-components";
import { CartModal } from "./components/CartModal.jsx";
import { Header } from "./components/Header.jsx";
import { ProductCard } from "./components/ProductCard.jsx";
import { useCartContext } from "./context/CartContext.jsx";
import products from "./data/products.js";

const Global = createGlobalStyle`
  :root {
    --bg: #0b0b0f;
    --card: #121218;
    --muted: #9aa3b2;
    --text: #eaeef5;
    --primary: #6C65E8;
    --primary-600: #5c55de;
    --outline: #222431;
  }
  * { box-sizing: border-box; }
  html, body, #root { height: 100%; }
  body {
    margin: 0;
    font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, 'Helvetica Neue', Arial;
    color: var(--text);
    background: radial-gradient(1200px 800px at 20% -10%, #181727 0%, #0b0b0f 60%);
  }
  button { font: inherit; }
`;

const Container = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px;
`;

const Grid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export default function App() {
  const cart = useCartContext();

  return (
    <>
      <Global />
      <Header onOpenCart={() => cart.setCartOpen(true)} count={cart.count} />
      <Container>
        <h2 style={{ margin: "16px 0 8px 0" }}>Produtos</h2>
        <p style={{ color: "var(--muted)", marginTop: 0 }}>
          Exemplo base com styled-components e Vite (JS)
        </p>
        <Grid>
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={() => cart.addToCart(p)}
            />
          ))}
        </Grid>
      </Container>
      <CartModal
        open={cart.isCartOpen}
        onClose={() => cart.setCartOpen(false)}
        items={cart.products}
      />
    </>
  );
}
