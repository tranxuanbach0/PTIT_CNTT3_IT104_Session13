import React from "react";

type Task = {
  id: number;
  name: string;
  assign: string;
  status: boolean;       
  created_at: string;       
  completed_at: string | null;
};

type State = {
  tasks: Task[];
  nameInput: string;
  assignInput: string;
  editingId: number | null;
};

function fmt(d: Date) {
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export default class Todolist extends React.Component<unknown, State> {
  state: State = {
    tasks: [],
    nameInput: "",
    assignInput: "",
    editingId: null,
  };

  addOrSave = (e: React.FormEvent) => {
    e.preventDefault();
    const { nameInput, assignInput, editingId, tasks } = this.state;
    if (!nameInput.trim() || !assignInput.trim()) return;

    if (editingId == null) {
      const now = new Date();
      const t: Task = {
        id: tasks.length ? Math.max(...tasks.map(x => x.id)) + 1 : 1,
        name: nameInput.trim(),
        assign: assignInput.trim(),
        status: false,
        created_at: fmt(now),
        completed_at: null,
      };
      this.setState({ tasks: [...tasks, t], nameInput: "", assignInput: "" });
    } else {
      this.setState({
        tasks: tasks.map(t =>
          t.id === editingId ? { ...t, name: nameInput.trim(), assign: assignInput.trim() } : t
        ),
        editingId: null,
        nameInput: "",
        assignInput: "",
      });
    }
  };

  startEdit = (id: number) => {
    const t = this.state.tasks.find(x => x.id === id);
    if (!t) return;
    this.setState({ editingId: id, nameInput: t.name, assignInput: t.assign });
  };

  cancelEdit = () => this.setState({ editingId: null, nameInput: "", assignInput: "" });

  remove = (id: number) =>
    this.setState({ tasks: this.state.tasks.filter(t => t.id !== id) });

  toggleDone = (id: number) =>
    this.setState({
      tasks: this.state.tasks.map(t =>
        t.id === id
          ? {
              ...t,
              status: !t.status,
              completed_at: !t.status ? fmt(new Date()) : null,
            }
          : t
      ),
    });

  render() {
    const { tasks, nameInput, assignInput, editingId } = this.state;

    return (
      <div style={{ padding: 24 }}>
        <h2>Todolist</h2>

        <form onSubmit={this.addOrSave} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <input
            placeholder="Tên công việc"
            value={nameInput}
            onChange={e => this.setState({ nameInput: e.target.value })}
            style={{ padding: 8, minWidth: 220 }}
          />
          <input
            placeholder="Người thực hiện"
            value={assignInput}
            onChange={e => this.setState({ assignInput: e.target.value })}
            style={{ padding: 8, minWidth: 180 }}
          />
          <button type="submit" style={{ padding: "8px 12px" }}>
            {editingId == null ? "Thêm" : "Lưu"}
          </button>
          {editingId != null && (
            <button type="button" onClick={this.cancelEdit} style={{ padding: "8px 12px" }}>
              Hủy
            </button>
          )}
        </form>

        <table style={{ borderCollapse: "collapse", width: "100%", maxWidth: 900 }}>
          <thead>
            <tr>
              <th style={th}>STT</th>
              <th style={th}>Tên công việc</th>
              <th style={th}>Người thực hiện</th>
              <th style={th}>Trạng thái</th>
              <th style={th}>Thời gian tạo</th>
              <th style={th}>Thời gian hoàn thành</th>
              <th style={th}>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 && (
              <tr>
                <td style={td} colSpan={7}>Chưa có công việc nào</td>
              </tr>
            )}
            {tasks.map((t, i) => (
              <tr key={t.id} style={{ background: t.status ? "#f1fff1" : "transparent" }}>
                <td style={td}>{i + 1}</td>
                <td style={td}>{t.name}</td>
                <td style={td}>{t.assign}</td>
                <td style={td}>{t.status ? "Hoàn thành" : "Chưa hoàn thành"}</td>
                <td style={td}>{t.created_at}</td>
                <td style={td}>{t.completed_at ?? "-"}</td>
                <td style={td}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => this.toggleDone(t.id)}>
                      {t.status ? "Hoàn tác" : "Hoàn thành"}
                    </button>
                    <button onClick={() => this.startEdit(t.id)}>Sửa</button>
                    <button onClick={() => this.remove(t.id)}>Xóa</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

const th: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "8px 10px",
  textAlign: "left",
  background: "#fafafa",
};

const td: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: "8px 10px",
};
