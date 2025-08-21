import React from "react";
import ProductChild from "./ProductChild";

type Product = { id: number; name: string; price: number; quantity: number };

type State = { product: Product };

export default class ProductParent extends React.Component<unknown, State> {
  state: State = {
    product: { id: 1, name: "Bưởi ba roi", price: 12000, quantity: 6 },
  };

  render() {
    return <ProductChild product={this.state.product} />;
  }
}
