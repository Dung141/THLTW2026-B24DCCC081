import { useState } from "react";
import { Layout, Menu, Button } from "antd";
import { HomeOutlined, UserOutlined, EditOutlined, TagOutlined } from "@ant-design/icons";
import Home from "./Home";
import About from "./About";
import ManagePost from "./ManagePost";
import ManageTag from "./ManageTag";
import PostDetail from "./PostDetail";

const { Header, Content, Sider } = Layout;

export default function TH07() {
  const [currentView, setCurrentView] = useState("home");
  const [selectedPost, setSelectedPost] = useState(null);

  const menuItems = [
    {
      key: "home",
      icon: <HomeOutlined />,
      label: "Trang chủ",
    },
    {
      key: "about",
      icon: <UserOutlined />,
      label: "Giới thiệu",
    },
    {
      key: "manage-post",
      icon: <EditOutlined />,
      label: "Quản lý bài viết",
    },
    {
      key: "manage-tag",
      icon: <TagOutlined />,
      label: "Quản lý thẻ",
    },
  ];

  const renderContent = () => {
    if (selectedPost) {
      return (
        <PostDetail
          post={selectedPost}
          onBack={() => setSelectedPost(null)}
        />
      );
    }

    switch (currentView) {
      case "home":
        return <Home onPostClick={setSelectedPost} />;
      case "about":
        return <About />;
      case "manage-post":
        return <ManagePost />;
      case "manage-tag":
        return <ManageTag />;
      default:
        return <Home onPostClick={setSelectedPost} />;
    }
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ display: "flex", alignItems: "center" }}>
        <div style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
          Blog Cá Nhân
        </div>
      </Header>

      <Layout>
        <Sider width={200} style={{ background: "#fff" }}>
          <Menu
            mode="inline"
            selectedKeys={[currentView]}
            onClick={({ key }) => {
              setCurrentView(key);
              setSelectedPost(null);
            }}
            style={{ height: "100%", borderRight: 0 }}
            items={menuItems}
          />
        </Sider>

        <Layout style={{ padding: "0 24px 24px" }}>
          <Content
            style={{
              padding: 24,
              margin: 0,
              minHeight: 280,
              background: "#fff",
            }}
          >
            {renderContent()}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}
