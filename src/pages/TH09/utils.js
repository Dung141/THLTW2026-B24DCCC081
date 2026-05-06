const DEFAULT_TASKS = [
  {
    id: 1,
    name: "Chuẩn bị báo cáo",
    description: "Hoàn thành báo cáo tuần và gửi cho trưởng nhóm.",
    deadline: "2026-05-10",
    priority: "high",
    status: "todo",
    tags: ["work", "urgent"],
  },
  {
    id: 2,
    name: "Đọc tài liệu dự án",
    description: "Nghiên cứu yêu cầu và cập nhật plan.",
    deadline: "2026-05-12",
    priority: "medium",
    status: "doing",
    tags: ["planning"],
  },
  {
    id: 3,
    name: "Gửi email khách hàng",
    description: "Thông báo tiến độ và xin xác nhận lịch họp.",
    deadline: "2026-05-08",
    priority: "low",
    status: "done",
    tags: ["communication"],
  },
];

export const saveData = (data) => {
  try {
    localStorage.setItem("tasks", JSON.stringify(data));
  } catch (error) {
    console.error("Không thể lưu tasks vào localStorage", error);
  }
};

export const loadData = () => {
  try {
    const raw = localStorage.getItem("tasks");
    if (raw) {
      return JSON.parse(raw);
    }
    return DEFAULT_TASKS;
  } catch (error) {
    console.error("Không thể tải tasks từ localStorage", error);
    return DEFAULT_TASKS;
  }
};
