import React from "react";

type Product = { id: number; name: string; price: number; quantity: number };

type Props = { product: Product };

export default class ProductChild extends React.Component<Props> {
  render() {
    const { id, name, price, quantity } = this.props.product;
    const priceVN = new Intl.NumberFormat("vi-VN").format(price) + " đ";
    return (
      <div style={{ padding: 24 }}>
        <h3>Dữ liệu trong component con</h3>
        <p>Id: {id}</p>
        <p>Product name: {name}</p>
        <p>Price: {priceVN}</p>
        <p>Quantity: {quantity}</p>
      </div>
    );
  }
}
