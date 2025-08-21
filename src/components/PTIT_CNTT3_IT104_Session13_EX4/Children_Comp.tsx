import React from "react";

type Props = {
  fullName: string;
};

export default class Children_Comp extends React.Component<Props> {
  render() {
    return (
      <div>
        <h3>Họ và tên bên component con: {this.props.fullName}</h3>
      </div>
    );
  }
}
