import React from 'react'
import styled from 'styled-components'

const Card = styled.article`
  background: var(--card);
  border: 1px solid var(--outline);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 100%;
  box-shadow: 0 2px 20px rgba(0,0,0,0.2);
`
const Img = styled.img`
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
`
const Body = styled.div`
  padding: 12px;
  display: grid;
  gap: 8px;
`
const Title = styled.h3`
  margin: 0;
  font-size: 16px;
`
const Price = styled.div`
  color: var(--muted);
  font-weight: 600;
`
const Btn = styled.button`
  margin-top: auto;
  background: transparent;
  color: var(--primary);
  border: 1px solid var(--primary);
  border-radius: 10px;
  padding: 10px 12px;
  cursor: pointer;
  transition: background .15s ease;
  &:hover {
    background: rgba(108,101,232,.12);
  }
`

export function ProductCard({ product, onAdd }) {
  return (
    <Card>
      <Img src={product.image} alt={product.title} />
      <Body>
        <Title>{product.title}</Title>
        <Price>R$ {product.price.toFixed(2)}</Price>
        <Btn onClick={onAdd}>Adicionar ao carrinho</Btn>
      </Body>
    </Card>
  )
}
