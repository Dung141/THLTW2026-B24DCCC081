export const posts = [
  {
    id: 1,
    title: "Giới thiệu về React Hooks",
    summary: "React Hooks là một tính năng mới trong React 16.8 cho phép sử dụng state và các tính năng khác của React mà không cần viết class component.",
    content: `# Giới thiệu về React Hooks

React Hooks là một tính năng mới được giới thiệu trong React 16.8, cho phép bạn sử dụng state và các tính năng khác của React mà không cần viết class component.

## Tại sao nên sử dụng Hooks?

- **Đơn giản hóa code**: Không cần viết class component phức tạp
- **Tái sử dụng logic**: Có thể chia sẻ logic giữa các component dễ dàng
- **Code ngắn gọn hơn**: Giảm boilerplate code

## Các Hook phổ biến

### useState
\`\`\`jsx
const [count, setCount] = useState(0);
\`\`\`

### useEffect
\`\`\`jsx
useEffect(() => {
  document.title = \`You clicked \${count} times\`;
}, [count]);
\`\`\`

## Kết luận

React Hooks giúp viết React component trở nên dễ dàng và trực quan hơn.`,
    image: "https://via.placeholder.com/400x250?text=React+Hooks",
    author: "Nguyễn Văn A",
    createdAt: "15/12/2023",
    tags: ["react", "javascript", "hooks"],
    status: "Đã đăng",
    views: 125
  },
  {
    id: 2,
    title: "TypeScript cho người mới bắt đầu",
    summary: "TypeScript là một superset của JavaScript, cung cấp type checking tĩnh và các tính năng OOP mạnh mẽ.",
    content: `# TypeScript cho người mới bắt đầu

TypeScript là một ngôn ngữ lập trình được phát triển bởi Microsoft, là một superset của JavaScript với khả năng type checking tĩnh.

## Lợi ích của TypeScript

- **Type Safety**: Phát hiện lỗi sớm trong quá trình development
- **Better IDE Support**: Autocomplete và refactoring tốt hơn
- **Maintainable Code**: Code dễ bảo trì và mở rộng

## Cú pháp cơ bản

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
}

function greetUser(user: User): string {
  return \`Hello, \${user.name}!\`;
}
\`\`\`

## Kết luận

TypeScript giúp viết JavaScript code an toàn và dễ bảo trì hơn.`,
    image: "https://via.placeholder.com/400x250?text=TypeScript",
    author: "Nguyễn Văn A",
    createdAt: "10/12/2023",
    tags: ["typescript", "javascript", "programming"],
    status: "Đã đăng",
    views: 89
  },
  {
    id: 3,
    title: "Node.js và Express.js",
    summary: "Hướng dẫn xây dựng REST API với Node.js và Express.js framework.",
    content: `# Node.js và Express.js

Node.js là một runtime JavaScript được xây dựng trên Chrome's V8 JavaScript engine. Express.js là một framework web phổ biến cho Node.js.

## Cài đặt

\`\`\`bash
npm install express
\`\`\`

## Tạo server cơ bản

\`\`\`javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
\`\`\`

## Routing

\`\`\`javascript
app.get('/api/users', (req, res) => {
  // Get all users
});

app.post('/api/users', (req, res) => {
  // Create new user
});
\`\`\`

## Middleware

\`\`\`javascript
app.use(express.json()); // Parse JSON bodies
app.use(cors()); // Enable CORS
\`\`\``,
    image: "https://via.placeholder.com/400x250?text=Node.js",
    author: "Nguyễn Văn A",
    createdAt: "05/12/2023",
    tags: ["nodejs", "express", "backend"],
    status: "Đã đăng",
    views: 67
  },
  {
    id: 4,
    title: "Docker cho Developer",
    summary: "Giới thiệu về containerization với Docker và cách sử dụng trong development workflow.",
    content: `# Docker cho Developer

Docker là một nền tảng containerization cho phép đóng gói ứng dụng và dependencies vào một container độc lập.

## Tại sao dùng Docker?

- **Consistency**: Chạy được trên mọi môi trường
- **Isolation**: Không conflict với các ứng dụng khác
- **Scalability**: Dễ dàng scale ứng dụng

## Dockerfile cơ bản

\`\`\`dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

## Docker Compose

\`\`\`yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
  db:
    image: postgres:13
    environment:
      POSTGRES_PASSWORD: password
\`\`\``,
    image: "https://via.placeholder.com/400x250?text=Docker",
    author: "Nguyễn Văn A",
    createdAt: "01/12/2023",
    tags: ["docker", "devops", "containerization"],
    status: "Nháp",
    views: 45
  },
  {
    id: 5,
    title: "AWS Cloud Services",
    summary: "Tổng quan về các dịch vụ cloud phổ biến của Amazon Web Services.",
    content: `# AWS Cloud Services

Amazon Web Services (AWS) cung cấp hơn 200 dịch vụ cloud computing toàn diện.

## EC2 - Elastic Compute Cloud

EC2 là dịch vụ máy ảo trên cloud, cho phép chạy ứng dụng trên các instance có thể scale.

## S3 - Simple Storage Service

S3 là dịch vụ lưu trữ object, lý tưởng cho static files, backups, và data lakes.

## Lambda

Serverless compute service, cho phép chạy code mà không cần quản lý server.

## RDS - Relational Database Service

Managed database service cho MySQL, PostgreSQL, Oracle, SQL Server.`,
    image: "https://via.placeholder.com/400x250?text=AWS",
    author: "Nguyễn Văn A",
    createdAt: "25/11/2023",
    tags: ["aws", "cloud", "devops"],
    status: "Đã đăng",
    views: 78
  },
  {
    id: 6,
    title: "Git và GitHub Workflow",
    summary: "Hướng dẫn sử dụng Git và GitHub hiệu quả trong dự án development.",
    content: `# Git và GitHub Workflow

Git là hệ thống quản lý phiên bản phân tán, GitHub là nền tảng hosting Git repositories.

## Git cơ bản

\`\`\`bash
# Clone repository
git clone https://github.com/user/repo.git

# Tạo branch mới
git checkout -b feature/new-feature

# Commit changes
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature
\`\`\`

## Pull Request Workflow

1. Fork repository
2. Clone local
3. Tạo feature branch
4. Commit changes
5. Push và tạo Pull Request
6. Code review
7. Merge

## Best Practices

- Viết commit message rõ ràng
- Sử dụng feature branches
- Code review trước khi merge
- Sử dụng .gitignore`,
    image: "https://via.placeholder.com/400x250?text=Git",
    author: "Nguyễn Văn A",
    createdAt: "20/11/2023",
    tags: ["git", "github", "version-control"],
    status: "Đã đăng",
    views: 92
  }
];

export const tags = [
  "react",
  "javascript",
  "typescript",
  "nodejs",
  "express",
  "docker",
  "aws",
  "cloud",
  "devops",
  "git",
  "github",
  "version-control",
  "programming",
  "backend",
  "frontend",
  "hooks",
  "containerization"
];
