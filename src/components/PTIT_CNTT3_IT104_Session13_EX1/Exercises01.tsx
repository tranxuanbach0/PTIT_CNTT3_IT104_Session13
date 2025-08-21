import React from "react";

type State = {
  fullName: string;
};

export default class Exercises01 extends React.Component<unknown, State> {
  state: State = {
    fullName: "Nguyễn Minh Sơn",
  };

  render() {
    return (
      <div style={{ padding: 24 }}>
        <h1>Họ và tên: {this.state.fullName}</h1>
      </div>
    );
  }
}
