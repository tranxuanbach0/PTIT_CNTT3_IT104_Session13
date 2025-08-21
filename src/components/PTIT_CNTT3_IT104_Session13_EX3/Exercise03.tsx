import React from "react";

type User = { id: number; name: string; age: number };
type State = { users: User[] };

export default class Exercise03 extends React.Component<unknown, State> {
  state: State = {
    users: [
      { id: 1, name: "John", age: 30 },
      { id: 2, name: "Mary", age: 25 },
      { id: 3, name: "Jane", age: 20 },
    ],
  };

  render() {
    return (
      <div style={{ padding: 24 }}>
        <table style={{ borderCollapse: "collapse", minWidth: 240 }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #999", padding: "6px 12px" }}>Id</th>
              <th style={{ border: "1px solid #999", padding: "6px 12px" }}>Name</th>
              <th style={{ border: "1px solid #999", padding: "6px 12px" }}>Age</th>
            </tr>
          </thead>
          <tbody>
            {this.state.users.map(u => (
              <tr key={u.id}>
                <td style={{ border: "1px solid #999", padding: "6px 12px" }}>{u.id}</td>
                <td style={{ border: "1px solid #999", padding: "6px 12px" }}>{u.name}</td>
                <td style={{ border: "1px solid #999", padding: "6px 12px" }}>{u.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
