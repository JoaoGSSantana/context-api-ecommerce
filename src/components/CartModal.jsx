import styled from "styled-components";
import { useCartContext } from "../context/CartContext";

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: grid;
  place-items: center;
  z-index: 20;
`;
const Sheet = styled.div`
  width: min(720px, 92vw);
  max-height: 82vh;
  overflow: auto;
  border-radius: 16px;
  border: 1px solid var(--outline);
  background: var(--card);
  box-shadow: 0 20px 90px rgba(0, 0, 0, 0.5);
`;
const Head = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid var(--outline);
  position: sticky;
  top: 0;
  backdrop-filter: blur(6px);
  background: rgba(18, 18, 24, 0.85);
  z-index: 1;
`;
const Close = styled.button`
  background: transparent;
  border: 1px solid var(--outline);
  color: var(--text);
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;
`;
const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 12px;
  display: grid;
  gap: 10px;
`;
const Row = styled.li`
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: 12px;
  align-items: center;
  background: #111119;
  border: 1px solid var(--outline);
  border-radius: 12px;
  padding: 8px;
`;
const Thumb = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
`;
const Qty = styled.span`
  color: var(--muted);
  font-size: 14px;
`;

const Remove = styled.button`
  background: transparent;
  border: 1px solid var(--outline);
  color: var(--text);
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;
`;

const Total = styled.div`
  padding: 12px 16px;
  border-top: 1px solid var(--outline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  bottom: 0;
  background: rgba(18, 18, 24, 0.85);
  backdrop-filter: blur(6px);
`;
const Checkout = styled.button`
  background: var(--primary);
  color: white;
  border: 0;
  padding: 10px 16px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
`;

export function CartModal({ open, onClose, items }) {
  if (!open) return null;

  const cart = useCartContext();

  return (
    <Backdrop onClick={onClose}>
      <Sheet onClick={(e) => e.stopPropagation()}>
        <Head>
          <h3 style={{ margin: 0 }}>Seu carrinho</h3>
          <Close onClick={onClose}>Fechar</Close>
        </Head>

        <List>
          {items.map((it) => (
            <Row key={it.id}>
              <Thumb src={it.image} alt={it.title} />
              <div>
                <div style={{ fontWeight: 600 }}>{it.title}</div>
                <Qty>
                  Qtd: {it.qty} — R$ {(it.price * it.qty).toFixed(2)}
                </Qty>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                <Remove onClick={() => cart.removeFromCart(it.id)}>
                  x remover
                </Remove>
                <div style={{ fontWeight: 700 }}>R$ {it.price.toFixed(2)}</div>
              </div>
            </Row>
          ))}
        </List>

        <Total>
          <div style={{ fontWeight: 700 }}>Subtotal</div>
          <div style={{ fontWeight: 800 }}>R$ {cart.subtotal}</div>
        </Total>

        <div style={{ padding: "12px 16px" }}>
          <Checkout>Finalizar compra</Checkout>
        </div>
      </Sheet>
    </Backdrop>
  );
}
