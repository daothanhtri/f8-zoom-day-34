const { useState, useEffect } = React;

function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + "...";
}

function ProductListApp() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
      .then((response) => response.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching posts:", error);
        setLoading(false);
      });
  }, []);

  const openModal = (post) => {
    setSelectedPost(post);
  };

  const closeModal = () => {
    setSelectedPost(null);
  };

  if (loading) {
    return (
      <div className="container">
        <h2>Product List</h2>
        <p className="loading-message">Đang tải...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="product-grid">
        {posts.map((post) => (
          <div key={post.id} className="product-card">
            <div>
              <h4>
                {post.id}. {capitalizeFirstLetter(post.title)}
              </h4>
              <p>{truncateText(post.body, 100)}</p>
            </div>
            <div className="actions">
              <button onClick={() => openModal(post)}>Xem chi tiết</button>
            </div>
          </div>
        ))}
      </div>

      {selectedPost && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-button" onClick={closeModal}>
              &times;
            </button>
            <h3>{capitalizeFirstLetter(selectedPost.title)}</h3>
            <p>
              <strong>ID:</strong> {selectedPost.id}
            </p>
            <p>{selectedPost.body}</p>
          </div>
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<ProductListApp />);
