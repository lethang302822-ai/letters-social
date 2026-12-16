import { useState } from 'react';
import './App.css';

// Component con hiển thị từng bài viết (sử dụng Props)
function PostItem({ post, onLike }) {
  return (
    <div className="post-card">
      <div className="post-header">
        <strong className="author-name">{post.author}</strong>{' '}
        <span className="post-time">{post.time}</span>
      </div>
      <p className="post-content">{post.content}</p>
      <div className="post-footer">
        <span className="like-count">{post.likes} lượt thích</span>
        <button
          className="btn-like"
          onClick={() => onLike(post.id)}
          disabled={post.liked}
        >
          {post.liked ? 'Đã thích' : 'Thích'}
        </button>
      </div>
    </div>
  );
}

// Component chính quản lý danh sách và trạng thái ẩn/hiện (sử dụng State)
function App() {
  const [showFeed, setShowFeed] = useState(true);
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Nguyễn Minh Anh',
      time: '08:30',
      content: 'Hôm nay bắt đầu học React!',
      likes: 4,
      liked: false,
    },
    {
      id: 2,
      author: 'Trần Quốc Bảo',
      time: '09:15',
      content: 'Mình vừa tạo Component đầu tiên.',
      likes: 7,
      liked: false,
    },
    {
      id: 3,
      author: 'Lê Hoài Nam',
      time: '10:00',
      content: 'Props giúp tái sử dụng giao diện.',
      likes: 2,
      liked: false,
    },
    {
      id: 4,
      author: 'Phạm Thu Hà',
      time: '11:20',
      content: 'State thay đổi, giao diện cập nhật.',
      likes: 9,
      liked: false,
    },
    {
      id: 5,
      author: 'Võ Gia Huy',
      time: '13:45',
      content: 'Cùng xây dựng Letters Social Mini!',
      likes: 3,
      liked: false,
    },
  ]);

  // Hàm xử lý tăng lượt thích khi bấm nút "Thích"
  const handleLike = (id) => {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === id && !post.liked
          ? { ...post, likes: post.likes + 1, liked: true }
          : post
      )
    );
  };

  return (
    <div className="app-wrapper">
      {/* Header màu xanh dương */}
      <header className="app-header">
        <h1>Letters Social Mini</h1>
        <p>Bảng tin lớp Ứng dụng Web</p>
      </header>

      {/* Khu vực nội dung chính */}
      <main className="main-container">
        <button
          className="btn-toggle"
          onClick={() => setShowFeed(!showFeed)}
        >
          {showFeed ? 'Ẩn bảng tin' : 'Hiện bảng tin'}
        </button>

        {showFeed && (
          <section className="feed-section">
            <h2 className="feed-title">Bảng tin ({posts.length} bài viết)</h2>
            <div className="post-list">
              {posts.map((post) => (
                <PostItem key={post.id} post={post} onLike={handleLike} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;