import React from "react";
import DetailPost from "./DetailPost";

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
};

type State = { posts: Post[] };

export default class ListPost extends React.Component<unknown, State> {
  state: State = {
    posts: [
      {
        id: 1,
        title: "Tại sao nên học ReactJS",
        content: "Học ReactJS để đi làm",
        author: "David",
      },
      {
        id: 2,
        title: "Props trong ReactJS",
        content: "Props giúp truyền dữ liệu từ component con xuống component cha",
        author: "Linda",
      },
      {
        id: 3,
        title: "State trong ReactJS là gì?",
        content: "State giúp quản lý trạng thái dữ liệu bên trong một component",
        author: "David",
      },
    ],
  };

  render() {
    return (
      <div style={{ padding: 24 }}>
        <h2>Danh sách bài viết</h2>
        {this.state.posts.map((p) => (
          <DetailPost key={p.id} post={p} />
        ))}
      </div>
    );
  }
}
