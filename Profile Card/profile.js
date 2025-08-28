const { useState, useEffect } = React;

function ProfileCard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Placeholder avatar URL. Bạn có thể thay thế bằng URL hình ảnh của mình.
  const defaultAvatarUrl =
    "https://adventuretime.popgeeks.com/wp-content/uploads/2023/11/finn-the-human-adventure-time-gigapixel-lines-1024x576-1024x585.webp";

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((response) => response.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching user:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container profile-container">
        <p className="loading-message">Đang tải thông tin hồ sơ...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container profile-container">
        <p className="loading-message">Không tìm thấy thông tin người dùng.</p>
      </div>
    );
  }

  return (
    <div className="container profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar-wrapper">
            <img
              src={defaultAvatarUrl}
              alt="User Avatar"
              className="profile-avatar"
            />
          </div>
          <h3 className="profile-name">{user.name}</h3>
          <p className="profile-username">@{user.username}</p>
        </div>

        <div className="profile-details-grid">
          <div className="detail-item">
            <span className="detail-icon">✉️</span>
            <div className="detail-content">
              <span className="detail-label">Email:</span>
              <a href={`mailto:${user.email}`} className="detail-value">
                {user.email}
              </a>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">📞</span>
            <div className="detail-content">
              <span className="detail-label">Phone:</span>
              <span className="detail-value">{user.phone}</span>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">🌐</span>
            <div className="detail-content">
              <span className="detail-label">Website:</span>
              <a
                href={`http://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-value"
              >
                {user.website}
              </a>
            </div>
          </div>
          <div className="detail-item full-width">
            <span className="detail-icon">📍</span>
            <div className="detail-content">
              <span className="detail-label">Address:</span>
              <span className="detail-value">
                {user.address.street}, {user.address.suite}, {user.address.city}
                , {user.address.zipcode}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<ProfileCard />);
