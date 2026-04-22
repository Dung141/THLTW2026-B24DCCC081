import { Card, Avatar, Row, Col, Divider, Space } from "antd";
import { GithubOutlined, LinkedinOutlined, MailOutlined, GlobalOutlined } from "@ant-design/icons";

export default function About() {
  return (
    <div style={{ padding: 20 }}>
      <Card style={{ maxWidth: 800, margin: "0 auto" }}>
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} md={8}>
            <div style={{ textAlign: "center" }}>
              <Avatar
                size={120}
                src="https://via.placeholder.com/120x120?text=Avatar"
                style={{ marginBottom: 16 }}
              />
              <h2 style={{ marginBottom: 8 }}>Nguyễn Văn A</h2>
              <p style={{ color: "#666", marginBottom: 16 }}>Full Stack Developer</p>
            </div>
          </Col>

          <Col xs={24} md={16}>
            <div>
              <h3 style={{ marginBottom: 16 }}>Giới thiệu</h3>
              <p style={{ lineHeight: 1.6, marginBottom: 16 }}>
                Xin chào! Tôi là Nguyễn Văn A, một lập trình viên full-stack với niềm đam mê 
                phát triển ứng dụng web hiện đại. Tôi có kinh nghiệm làm việc với React, Node.js, 
                và các công nghệ web khác.
              </p>

              <h3 style={{ marginBottom: 16 }}>Kinh nghiệm</h3>
              <ul style={{ lineHeight: 1.6, marginBottom: 16 }}>
                <li>5+ năm kinh nghiệm phát triển web</li>
                <li>Chuyên sâu về React và TypeScript</li>
                <li>Kinh nghiệm với Node.js và Express</li>
                <li>Thành thạo các công cụ DevOps và CI/CD</li>
              </ul>

              <h3 style={{ marginBottom: 16 }}>Kỹ năng</h3>
              <div style={{ marginBottom: 16 }}>
                <Space wrap>
                  <span style={{ background: "#f0f0f0", padding: "4px 8px", borderRadius: 4 }}>React</span>
                  <span style={{ background: "#f0f0f0", padding: "4px 8px", borderRadius: 4 }}>TypeScript</span>
                  <span style={{ background: "#f0f0f0", padding: "4px 8px", borderRadius: 4 }}>Node.js</span>
                  <span style={{ background: "#f0f0f0", padding: "4px 8px", borderRadius: 4 }}>Python</span>
                  <span style={{ background: "#f0f0f0", padding: "4px 8px", borderRadius: 4 }}>Docker</span>
                  <span style={{ background: "#f0f0f0", padding: "4px 8px", borderRadius: 4 }}>AWS</span>
                </Space>
              </div>

              <Divider />

              <h3 style={{ marginBottom: 16 }}>Liên hệ</h3>
              <Space direction="vertical" size="small">
                <div>
                  <MailOutlined style={{ marginRight: 8 }} />
                  <a href="mailto:nguyenvana@example.com">nguyenvana@example.com</a>
                </div>
                <div>
                  <GlobalOutlined style={{ marginRight: 8 }} />
                  <a href="https://nguyenvana.dev" target="_blank" rel="noopener noreferrer">
                    nguyenvana.dev
                  </a>
                </div>
              </Space>

              <Divider />

              <h3 style={{ marginBottom: 16 }}>Mạng xã hội</h3>
              <Space size="large">
                <a href="https://github.com/nguyenvana" target="_blank" rel="noopener noreferrer">
                  <GithubOutlined style={{ fontSize: 24, color: "#333" }} />
                </a>
                <a href="https://linkedin.com/in/nguyenvana" target="_blank" rel="noopener noreferrer">
                  <LinkedinOutlined style={{ fontSize: 24, color: "#0077b5" }} />
                </a>
              </Space>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
}
