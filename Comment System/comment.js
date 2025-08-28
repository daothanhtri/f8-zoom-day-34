const { useState, useEffect } = React;

const fakeTimeAgo = () => {
  const random = Math.random();
  if (random < 0.3) return "Vài phút trước";
  if (random < 0.6) return "2 giờ trước";
  if (random < 0.9) return "1 ngày trước";
  return "3 ngày trước";
};

let commentUniqId = 1000;

function CommentSystem() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCommentName, setNewCommentName] = useState("");
  const [newCommentEmail, setNewCommentEmail] = useState("");
  const [newCommentBody, setNewCommentBody] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments?postId=1")
      .then((response) => response.json())
      .then((data) => {
        const commentsWithTime = data.map((comment) => ({
          ...comment,
          timeAgo: fakeTimeAgo(),
        }));
        setComments(commentsWithTime);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching comments:", error);
        setLoading(false);
      });
  }, []);

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (
      newCommentName.trim() &&
      newCommentEmail.trim() &&
      newCommentBody.trim()
    ) {
      const newComment = {
        id: ++commentUniqId,
        name: newCommentName,
        email: newCommentEmail,
        body: newCommentBody,
        timeAgo: "Vừa gửi",
      };
      setComments([newComment, ...comments]);
      setNewCommentName("");
      setNewCommentEmail("");
      setNewCommentBody("");
    } else {
      alert("Vui lòng điền đầy đủ thông tin bình luận.");
    }
  };

  if (loading) {
    return (
      <div className="container">
        <p className="loading-message">Đang tải bình luận...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="comment-form">
        <h3>Thêm bình luận mới</h3>
        <form onSubmit={handleSubmitComment}>
          <label htmlFor="name">Tên:</label>
          <input
            id="name"
            type="text"
            value={newCommentName}
            onChange={(e) => setNewCommentName(e.target.value)}
            placeholder="Nhập tên của bạn"
            required
          />
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            value={newCommentEmail}
            onChange={(e) => setNewCommentEmail(e.target.value)}
            placeholder="Nhập email của bạn"
            required
          />
          <label htmlFor="body">Nội dung:</label>
          <textarea
            id="body"
            value={newCommentBody}
            onChange={(e) => setNewCommentBody(e.target.value)}
            placeholder="Nhập bình luận của bạn"
            rows="4"
            required
          ></textarea>
          <button type="submit">Gửi bình luận</button>
        </form>
      </div>

      <div className="comment-list">
        <h3>Các bình luận</h3>
        {comments.length === 0 ? (
          <p className="empty-message">Chưa có bình luận nào.</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <img
                src={`https://ui-avatars.com/api/?name=${comment.name}&background=random&size=50`}
                alt="Avatar"
                className="comment-avatar"
              />
              <div className="comment-details">
                <div className="comment-header">
                  <strong>{comment.name}</strong>
                  <span>{comment.timeAgo}</span>
                </div>
                <p className="comment-email">{comment.email}</p>
                <p className="comment-body">{comment.body}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<CommentSystem />);
