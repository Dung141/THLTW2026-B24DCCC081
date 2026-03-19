import { useState } from "react"
import { Tabs, Table, Button, Modal, Form, Input, Select, DatePicker, TimePicker, Rate, message } from "antd"
import { addEmployee, addService, book, updateAppointmentStatus, addReview, respondToReview, avgRating, countAppointmentsByDate, countAppointmentsByMonth, revenueByService, revenueByEmployee, updateEmployee, deleteEmployee, updateService, deleteService, Employee, Service, Appointment, Review } from "./services/booking"
import { employees, services, appointments, reviews } from "./storage"

const { TabPane } = Tabs
const { Option } = Select

export default function Page() {
  const [refresh, setRefresh] = useState(0)
  const forceRefresh = () => setRefresh(r => r + 1)

  const [empModal, setEmpModal] = useState(false)
  const [empForm] = Form.useForm<Employee>()

  const [svcModal, setSvcModal] = useState(false)
  const [svcForm] = Form.useForm<Service>()

  const [bookModal, setBookModal] = useState(false)
  const [bookForm] = Form.useForm<Appointment>()

  const [reviewModal, setReviewModal] = useState(false)
  const [reviewForm] = Form.useForm<Review>()

  const [respModal, setRespModal] = useState(false)
  const [respForm] = Form.useForm<{ response: string }>()
  const [currentReviewId, setCurrentReviewId] = useState<number | null>(null)

  const handleAddEmployee = () => {
    empForm.validateFields().then(values => {
      addEmployee(values)
      setEmpModal(false)
      empForm.resetFields()
      forceRefresh()
      message.success("Đã thêm nhân viên")
    })
  }

  const handleAddService = () => {
    svcForm.validateFields().then(values => {
      addService(values)
      setSvcModal(false)
      svcForm.resetFields()
      forceRefresh()
      message.success("Đã thêm dịch vụ")
    })
  }

  const handleBook = () => {
    bookForm.validateFields().then(values => {
      try {
        const dateStr = values.date.format('YYYY-MM-DD')
        const timeNum = parseInt(values.time.format('HH'))
        book({ ...values, date: dateStr, time: timeNum, status: 'PENDING' })
        setBookModal(false)
        bookForm.resetFields()
        forceRefresh()
        message.success("Đặt lịch thành công")
      } catch (e: any) {
        message.error(e.message)
      }
    })
  }

  const handleReview = () => {
    reviewForm.validateFields().then(values => {
      try {
        addReview(values)
        setReviewModal(false)
        reviewForm.resetFields()
        forceRefresh()
        message.success("Đã thêm đánh giá")
      } catch (e: any) {
        message.error(e.message)
      }
    })
  }

  const handleResponse = () => {
    respForm.validateFields().then(values => {
      if (currentReviewId) {
        respondToReview(currentReviewId, values.response)
        setRespModal(false)
        respForm.resetFields()
        setCurrentReviewId(null)
        forceRefresh()
        message.success("Đã thêm phản hồi")
      }
    })
  }

  const empColumns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Tên', dataIndex: 'name' },
    { title: 'Khách/Ngày', dataIndex: 'maxCustomerPerDay' },
    { title: 'Giờ làm', render: (r: Employee) => `${r.workStart}-${r.workEnd}` },
    { title: 'Ngày làm', render: (r: Employee) => r.workDays.map(d => ['CN','T2','T3','T4','T5','T6','T7'][d]).join(', ') },
    { title: 'Đánh giá TB', render: (r: Employee) => avgRating(r.id).toFixed(1) },
    { title: 'Hành động', render: (r: Employee) => (
      <Button danger onClick={() => { deleteEmployee(r.id); forceRefresh() }}>Xóa</Button>
    )}
  ]

  const svcColumns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Tên', dataIndex: 'name' },
    { title: 'Giá', dataIndex: 'price' },
    { title: 'Thời gian (phút)', dataIndex: 'duration' },
    { title: 'Hành động', render: (r: Service) => (
      <Button danger onClick={() => { deleteService(r.id); forceRefresh() }}>Xóa</Button>
    )}
  ]

  const apptColumns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Khách hàng', dataIndex: 'customerName' },
    { title: 'Ngày', dataIndex: 'date' },
    { title: 'Giờ', render: (r: Appointment) => `${r.time}:00` },
    { title: 'Nhân viên', render: (r: Appointment) => employees.find(e => e.id === r.employeeId)?.name },
    { title: 'Dịch vụ', render: (r: Appointment) => services.find(s => s.id === r.serviceId)?.name },
    { title: 'Trạng thái', dataIndex: 'status' },
    { title: 'Hành động', render: (r: Appointment) => (
      <Select value={r.status} onChange={v => { updateAppointmentStatus(r.id, v); forceRefresh() }}>
        <Option value="PENDING">Chờ duyệt</Option>
        <Option value="CONFIRMED">Xác nhận</Option>
        <Option value="COMPLETED">Hoàn thành</Option>
        <Option value="CANCELLED">Hủy</Option>
      </Select>
    )}
  ]

  const reviewColumns = [
    { title: 'Lịch hẹn ID', dataIndex: 'appointmentId' },
    { title: 'Đánh giá', dataIndex: 'rating' },
    { title: 'Nhận xét', dataIndex: 'comment' },
    { title: 'Phản hồi', dataIndex: 'employeeResponse' },
    { title: 'Hành động', render: (r: Review) => (
      <Button onClick={() => { setCurrentReviewId(r.id); setRespModal(true) }}>Phản hồi</Button>
    )}
  ]

  return (
    <div style={{ padding: 20 }}>
      <h1>Quản lý lịch cho Spa</h1>
      <Tabs defaultActiveKey="1">
        <TabPane tab="Nhân viên" key="1">
          <Button onClick={() => setEmpModal(true)}>Thêm nhân viên</Button>
          <Table dataSource={employees} columns={empColumns} rowKey="id" key={refresh} />
        </TabPane>
        <TabPane tab="Dịch vụ" key="2">
          <Button onClick={() => setSvcModal(true)}>Thêm dịch vụ</Button>
          <Table dataSource={services} columns={svcColumns} rowKey="id" key={refresh} />
        </TabPane>
        <TabPane tab="Lịch hẹn" key="3">
          <Button onClick={() => setBookModal(true)}>Đặt lịch</Button>
          <Table dataSource={appointments} columns={apptColumns} rowKey="id" key={refresh} />
        </TabPane>
        <TabPane tab="Đánh giá" key="4">
          <Button onClick={() => setReviewModal(true)}>Thêm đánh giá</Button>
          <Table dataSource={reviews} columns={reviewColumns} rowKey="id" key={refresh} />
        </TabPane>
        <TabPane tab="Báo cáo" key="5">
          <p>Lịch hẹn hôm nay: {countAppointmentsByDate(new Date().toISOString().slice(0,10))}</p>
          <p>Lịch hẹn tháng này: {countAppointmentsByMonth(new Date().toISOString().slice(0,7))}</p>
          <p>Doanh thu dịch vụ 1: {revenueByService(1)}</p>
          <p>Doanh thu nhân viên 1: {revenueByEmployee(1)}</p>
        </TabPane>
      </Tabs>

      <Modal title="Thêm nhân viên" visible={empModal} onOk={handleAddEmployee} onCancel={() => setEmpModal(false)}>
        <Form form={empForm} layout="vertical">
          <Form.Item name="id" label="ID" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="name" label="Tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="maxCustomerPerDay" label="Khách/Ngày" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="workStart" label="Giờ bắt đầu" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="workEnd" label="Giờ kết thúc" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="workDays" label="Ngày làm việc" rules={[{ required: true }]}><Select mode="multiple">
            <Option value={1}>T2</Option><Option value={2}>T3</Option><Option value={3}>T4</Option>
            <Option value={4}>T5</Option><Option value={5}>T6</Option><Option value={6}>T7</Option><Option value={0}>CN</Option>
          </Select></Form.Item>
        </Form>
      </Modal>

      <Modal title="Thêm dịch vụ" visible={svcModal} onOk={handleAddService} onCancel={() => setSvcModal(false)}>
        <Form form={svcForm} layout="vertical">
          <Form.Item name="id" label="ID" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="name" label="Tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="price" label="Giá" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="duration" label="Thời gian (phút)" rules={[{ required: true }]}><Input type="number" /></Form.Item>
        </Form>
      </Modal>

      <Modal title="Đặt lịch hẹn" visible={bookModal} onOk={handleBook} onCancel={() => setBookModal(false)}>
        <Form form={bookForm} layout="vertical">
          <Form.Item name="id" label="ID" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="customerName" label="Tên khách hàng" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="date" label="Ngày" rules={[{ required: true }]}><DatePicker /></Form.Item>
          <Form.Item name="time" label="Giờ" rules={[{ required: true }]}><TimePicker format="HH" /></Form.Item>
          <Form.Item name="employeeId" label="Nhân viên" rules={[{ required: true }]}><Select>
            {employees.map(e => <Option key={e.id} value={e.id}>{e.name}</Option>)}
          </Select></Form.Item>
          <Form.Item name="serviceId" label="Dịch vụ" rules={[{ required: true }]}><Select>
            {services.map(s => <Option key={s.id} value={s.id}>{s.name}</Option>)}
          </Select></Form.Item>
        </Form>
      </Modal>

      <Modal title="Thêm đánh giá" visible={reviewModal} onOk={handleReview} onCancel={() => setReviewModal(false)}>
        <Form form={reviewForm} layout="vertical">
          <Form.Item name="id" label="ID" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="appointmentId" label="Lịch hẹn ID" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="rating" label="Đánh giá" rules={[{ required: true }]}><Rate /></Form.Item>
          <Form.Item name="comment" label="Nhận xét" rules={[{ required: true }]}><Input.TextArea /></Form.Item>
        </Form>
      </Modal>

      <Modal title="Phản hồi đánh giá" visible={respModal} onOk={handleResponse} onCancel={() => setRespModal(false)}>
        <Form form={respForm} layout="vertical">
          <Form.Item name="response" label="Phản hồi" rules={[{ required: true }]}><Input.TextArea /></Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
