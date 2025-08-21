import React from "react";

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
};

type Props = { post: Post };

export default class DetailPost extends React.Component<Props> {
  render() {
    const { id, title, content, author } = this.props.post;
    return (
      <div style={{ marginBottom: 16 }}>
        <p><b>Id:</b> {id}</p>
        <p><b>Title:</b> {title}</p>
        <p><b>Content:</b> {content}</p>
        <p><b>Author:</b> {author}</p>
        <hr />
      </div>
    );
  }
}
