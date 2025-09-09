import React from 'react'
import styled from 'styled-components'

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(10px);
  background: rgba(12, 12, 18, 0.65);
  border-bottom: 1px solid var(--outline);
`

const Wrap = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 700;
  letter-spacing: 0.3px;
`

const Dot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: var(--primary);
  display: inline-block;
  box-shadow: 0 0 24px var(--primary);
`

const CartBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: var(--primary);
  color: white;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: transform .08s ease;
  &:active { transform: translateY(1px); }
  &:hover { background: var(--primary-600); }
`

const Badge = styled.span`
  background: white;
  color: #16161d;
  padding: 2px 8px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 12px;
`

export function Header({ onOpenCart, count }) {
  return (
    <Bar>
      <Wrap>
        <Brand>
          <Dot />
          OnShop <span style={{color: 'var(--muted)', fontWeight: 500}}>/ demo</span>
        </Brand>
        <CartBtn onClick={onOpenCart} aria-label="Abrir carrinho">
          Carrinho <Badge>{count}</Badge>
        </CartBtn>
      </Wrap>
    </Bar>
  )
}
