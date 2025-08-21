import React from "react";
import Children_Comp from "./Children_Comp";

type State = {
  fullName: string;
};

export default class Parent_Comp extends React.Component<unknown, State> {
  state: State = {
    fullName: "Nguyễn Văn Nam",
  };

  render() {
    return (
      <div style={{ padding: 24 }}>
        <h2>Họ và tên bên component cha: {this.state.fullName}</h2>
        <Children_Comp fullName={this.state.fullName} />
      </div>
    );
  }
}
