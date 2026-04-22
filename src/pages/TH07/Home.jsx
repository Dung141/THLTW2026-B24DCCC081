import { useState, useEffect, useMemo } from "react";
import { Card, Row, Col, Input, Tag, Pagination, Empty } from "antd";
import { posts } from "./data";
import { debounce } from "lodash";

export default function Home({ onPostClick }) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [page, setPage] = useState(1);

  // Debounce search input
  const debouncedSetSearch = useMemo(
    () => debounce((value) => {
      setDebouncedSearch(value);
      setPage(1);
    }, 300),
    []
  );

  useEffect(() => {
    debouncedSetSearch(search);
    return () => {
      debouncedSetSearch.cancel();
    };
  }, [search, debouncedSetSearch]);

  const filtered = posts.filter((p) => {
    const matchTitle = p.title.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchTag = !selectedTag || (p.tags && p.tags.includes(selectedTag));
    return matchTitle && matchTag;
  });

  const pageData = filtered.slice((page - 1) * 9, page * 9);

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>Danh sách bài viết</h2>

      <Input
        placeholder="Tìm kiếm bài viết..."
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 20, padding: "10px" }}
      />

      {filtered.length === 0 ? (
        <Empty description="Không tìm thấy bài viết" />
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {pageData.map((item) => (
              <Col xs={24} sm={12} md={8} key={item.id}>
                <Card 
                  cover={
                    <img 
                      src={item.image} 
                      alt={item.title}
                      style={{ height: 200, objectFit: "cover" }}
                    />
                  }
                  hoverable
                  onClick={() => onPostClick && onPostClick(item)}
                  style={{ cursor: "pointer" }}
                >
                  <h3 style={{ marginBottom: 10 }}>{item.title}</h3>
                  <p style={{ color: "#666", marginBottom: 10 }}>{item.summary}</p>
                  <p style={{ fontSize: 12, color: "#999", marginBottom: 10 }}>
                    Tác giả: {item.author}
                  </p>

                  <div>
                    {item.tags && item.tags.map((tag) => (
                      <Tag
                        key={tag}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTag(tag);
                          setPage(1);
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        {tag}
                      </Tag>
                    ))}
                  </div>
                </Card>
              </Col>
            ))}
          </Row>

          <Pagination
            current={page}
            pageSize={9}
            total={filtered.length}
            onChange={setPage}
            style={{ marginTop: 30, textAlign: "center" }}
          />
        </>
      )}
    </div>
  );
}
