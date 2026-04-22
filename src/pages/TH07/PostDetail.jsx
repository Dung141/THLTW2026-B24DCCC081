import { useState, useEffect } from "react";
import { Button, Tag, Card, Row, Col } from "antd";
import ReactMarkdown from "react-markdown";
import { posts } from "./data";

export default function PostDetail({ post, onBack }) {
  const [currentPost, setCurrentPost] = useState(post);

  useEffect(() => {
    if (post) {
      // Tự động tăng view count
      const updatedPost = { ...post, views: post.views + 1 };
      setCurrentPost(updatedPost);
      
      // Cập nhật trong localStorage để duy trì view count
      const storedPosts = JSON.parse(localStorage.getItem('posts') || '[]');
      const postIndex = storedPosts.findIndex(p => p.id === post.id);
      if (postIndex !== -1) {
        storedPosts[postIndex] = updatedPost;
        localStorage.setItem('posts', JSON.stringify(storedPosts));
      }
    }
  }, [post]);

  if (!currentPost) {
    return <div style={{ padding: 20 }}>Không tìm thấy bài viết</div>;
  }

  // Tìm bài viết liên quan (cùng thẻ, trừ bài đang xem)
  const relatedPosts = posts
    .filter(p => 
      p.id !== currentPost.id && 
      p.tags && 
      currentPost.tags && 
      p.tags.some(tag => currentPost.tags.includes(tag))
    )
    .slice(0, 3);

  return (
    <div style={{ padding: 20 }}>
      <Button onClick={onBack} style={{ marginBottom: 20 }}>
        Quay lại
      </Button>

      <article>
        <h1 style={{ marginBottom: 10 }}>{currentPost.title}</h1>
        
        <div style={{ marginBottom: 20, color: "#666" }}>
          <p><strong>Tác giả:</strong> {currentPost.author}</p>
          <p><strong>Ngày đăng:</strong> {currentPost.createdAt}</p>
          <p><strong>Lượt xem:</strong> {currentPost.views}</p>
        </div>

        <div style={{ marginBottom: 20 }}>
          {currentPost.tags && currentPost.tags.map((tag) => (
            <Tag key={tag} color="blue" style={{ marginRight: 8 }}>
              {tag}
            </Tag>
          ))}
        </div>

        <div style={{ 
          lineHeight: 1.8, 
          fontSize: 16,
          marginBottom: 40,
          borderBottom: "1px solid #eee",
          paddingBottom: 40
        }}>
          <ReactMarkdown>{currentPost.content}</ReactMarkdown>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <h3 style={{ marginBottom: 20 }}>Bài viết liên quan</h3>
          <Row gutter={[16, 16]}>
            {relatedPosts.map((relatedPost) => (
              <Col xs={24} sm={12} md={8} key={relatedPost.id}>
                <Card 
                  cover={
                    <img 
                      src={relatedPost.image} 
                      alt={relatedPost.title}
                      style={{ height: 150, objectFit: "cover" }}
                    />
                  }
                  hoverable
                  size="small"
                >
                  <h4 style={{ marginBottom: 8, fontSize: 14 }}>{relatedPost.title}</h4>
                  <p style={{ fontSize: 12, color: "#666", marginBottom: 8 }}>
                    {relatedPost.summary}
                  </p>
                  <div>
                    {relatedPost.tags && relatedPost.tags.slice(0, 2).map((tag) => (
                      <Tag key={tag} size="small">{tag}</Tag>
                    ))}
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}
    </div>
  );
}
