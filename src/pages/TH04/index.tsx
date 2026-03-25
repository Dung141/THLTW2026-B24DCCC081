import { useState } from 'react'
import { Tabs, Table, Button, Modal, Form, Input, Select, DatePicker, message } from 'antd'
import { addSo } from "./sovanbang"
import { addQD } from "./quyetdinh"
import { addField, updateField, deleteField } from "./FieldConfig"
import { addVanBang } from "./VanBang"
import { search } from "./TraCuu"
import { sos, qds, fields, vanbangs } from "./storage"
import { FieldConfig, VanBang } from "./type"

const { TabPane } = Tabs
const { Option } = Select

export default function Page() {
  const [soModalVisible, setSoModalVisible] = useState(false)
  const [qdModalVisible, setQdModalVisible] = useState(false)
  const [fieldModalVisible, setFieldModalVisible] = useState(false)
  const [vanBangModalVisible, setVanBangModalVisible] = useState(false)
  const [searchModalVisible, setSearchModalVisible] = useState(false)
  const [editingField, setEditingField] = useState<FieldConfig | null>(null)
  const [searchResults, setSearchResults] = useState<VanBang[]>([])

  const [soForm] = Form.useForm()
  const [qdForm] = Form.useForm()
  const [fieldForm] = Form.useForm()
  const [vanBangForm] = Form.useForm()
  const [searchForm] = Form.useForm()

  // Quản lý sổ văn bằng
  const handleAddSo = () => {
    soForm.validateFields().then(values => {
      addSo(values.year)
      setSoModalVisible(false)
      soForm.resetFields()
      message.success('Thêm sổ thành công')
    })
  }

  // Quản lý quyết định
  const handleAddQD = () => {
    qdForm.validateFields().then(values => {
      addQD(values.soQD, values.ngay.format('DD-MM'), values.trichYeu, values.soId)
      setQdModalVisible(false)
      qdForm.resetFields()
      message.success('Thêm quyết định thành công')
    })
  }

  // Cấu hình fields
  const handleAddField = () => {
    fieldForm.validateFields().then(values => {
      if (editingField) {
        updateField(editingField.id, values.name, values.type)
        setEditingField(null)
        message.success('Cập nhật trường thành công')
      } else {
        addField(values.name, values.type)
        message.success('Thêm trường thành công')
      }
      setFieldModalVisible(false)
      fieldForm.resetFields()
    })
  }

  const handleEditField = (field: FieldConfig) => {
    setEditingField(field)
    fieldForm.setFieldsValue(field)
    setFieldModalVisible(true)
  }

  const handleDeleteField = (id: number) => {
    deleteField(id)
    message.success('Xóa trường thành công')
  }

  // Quản lý văn bằng
  const handleAddVanBang = () => {
    vanBangForm.validateFields().then(values => {
      const extra: Record<string, any> = {}
      fields.forEach(field => {
        extra[field.name] = values[field.name]
      })
      addVanBang(values.soId, values.soHieu, values.msv, values.name, values.birth.format('DD/MM/YYYY'), values.qdId, extra)
      setVanBangModalVisible(false)
      vanBangForm.resetFields()
      message.success('Thêm văn bằng thành công')
    })
  }

  // Tra cứu
  const handleSearch = () => {
    searchForm.validateFields().then(values => {
      const results = search(values.soHieu, values.msv, values.name, values.birth?.format('DD/MM/YYYY'))
      setSearchResults(results)
      setSearchModalVisible(true)
    })
  }

  const soColumns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Năm', dataIndex: 'year', key: 'year' },
    { title: 'Số hiện tại', dataIndex: 'current', key: 'current' },
  ]

  const qdColumns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Số QĐ', dataIndex: 'soQD', key: 'soQD' },
    { title: 'Ngày', dataIndex: 'ngay', key: 'ngay' },
    { title: 'Trích yếu', dataIndex: 'trichYeu', key: 'trichYeu' },
    { title: 'Sổ ID', dataIndex: 'soId', key: 'soId' },
    { title: 'Lượt tra cứu', dataIndex: 'count', key: 'count' },
  ]

  const fieldColumns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Tên', dataIndex: 'name', key: 'name' },
    { title: 'Kiểu', dataIndex: 'type', key: 'type' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: FieldConfig) => (
        <>
          <Button onClick={() => handleEditField(record)}>Sửa</Button>
          <Button danger onClick={() => handleDeleteField(record.id)}>Xóa</Button>
        </>
      ),
    },
  ]

  const vanBangColumns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Sổ ID', dataIndex: 'soId', key: 'soId' },
    { title: 'Số vào sổ', dataIndex: 'soVaoSo', key: 'soVaoSo' },
    { title: 'Số hiệu', dataIndex: 'soHieu', key: 'soHieu' },
    { title: 'MSV', dataIndex: 'msv', key: 'msv' },
    { title: 'Họ tên', dataIndex: 'name', key: 'name' },
    { title: 'Ngày sinh', dataIndex: 'birth', key: 'birth' },
    { title: 'QD ID', dataIndex: 'qdId', key: 'qdId' },
  ]

  return (
    <div>
      <h1>TH04 - Quản lý sổ văn bằng tốt nghiệp</h1>

      <Tabs defaultActiveKey="1">
        <TabPane tab="Quản lý sổ văn bằng" key="1">
          <Button onClick={() => setSoModalVisible(true)}>Thêm sổ</Button>
          <Table dataSource={sos} columns={soColumns} rowKey="id" />
        </TabPane>

        <TabPane tab="Quản lý quyết định" key="2">
          <Button onClick={() => setQdModalVisible(true)}>Thêm quyết định</Button>
          <Table dataSource={qds} columns={qdColumns} rowKey="id" />
        </TabPane>

        <TabPane tab="Cấu hình biểu mẫu" key="3">
          <Button onClick={() => setFieldModalVisible(true)}>Thêm trường</Button>
          <Table dataSource={fields} columns={fieldColumns} rowKey="id" />
        </TabPane>

        <TabPane tab="Quản lý văn bằng" key="4">
          <Button onClick={() => setVanBangModalVisible(true)}>Thêm văn bằng</Button>
          <Table dataSource={vanbangs} columns={vanBangColumns} rowKey="id" />
        </TabPane>

        <TabPane tab="Tra cứu văn bằng" key="5">
          <Form form={searchForm} layout="inline">
            <Form.Item name="soHieu" label="Số hiệu">
              <Input />
            </Form.Item>
            <Form.Item name="msv" label="MSV">
              <Input />
            </Form.Item>
            <Form.Item name="name" label="Họ tên">
              <Input />
            </Form.Item>
            <Form.Item name="birth" label="Ngày sinh">
              <DatePicker />
            </Form.Item>
            <Form.Item>
              <Button onClick={handleSearch}>Tìm kiếm</Button>
            </Form.Item>
          </Form>
        </TabPane>
      </Tabs>

      {/* Modal thêm sổ */}
      <Modal
        title="Thêm sổ văn bằng"
        visible={soModalVisible}
        onOk={handleAddSo}
        onCancel={() => setSoModalVisible(false)}
      >
        <Form form={soForm}>
          <Form.Item name="year" label="Năm" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal thêm quyết định */}
      <Modal
        title="Thêm quyết định"
        visible={qdModalVisible}
        onOk={handleAddQD}
        onCancel={() => setQdModalVisible(false)}
      >
        <Form form={qdForm}>
          <Form.Item name="soQD" label="Số QĐ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="ngay" label="Ngày" rules={[{ required: true }]}>
            <DatePicker />
          </Form.Item>
          <Form.Item name="trichYeu" label="Trích yếu" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="soId" label="Sổ ID" rules={[{ required: true }]}>
            <Select>
              {sos.map(so => <Option key={so.id} value={so.id}>{so.year}</Option>)}
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal thêm/sửa trường */}
      <Modal
        title={editingField ? "Sửa trường" : "Thêm trường"}
        visible={fieldModalVisible}
        onOk={handleAddField}
        onCancel={() => { setFieldModalVisible(false); setEditingField(null); fieldForm.resetFields() }}
      >
        <Form form={fieldForm}>
          <Form.Item name="name" label="Tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="type" label="Kiểu" rules={[{ required: true }]}>
            <Select>
              <Option value="string">String</Option>
              <Option value="number">Number</Option>
              <Option value="date">Date</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal thêm văn bằng */}
      <Modal
        title="Thêm văn bằng"
        visible={vanBangModalVisible}
        onOk={handleAddVanBang}
        onCancel={() => setVanBangModalVisible(false)}
      >
        <Form form={vanBangForm}>
          <Form.Item name="soId" label="Sổ" rules={[{ required: true }]}>
            <Select>
              {sos.map(so => <Option key={so.id} value={so.id}>{so.year}</Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="soHieu" label="Số hiệu" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="msv" label="MSV" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="name" label="Họ tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="birth" label="Ngày sinh" rules={[{ required: true }]}>
            <DatePicker />
          </Form.Item>
          <Form.Item name="qdId" label="Quyết định" rules={[{ required: true }]}>
            <Select>
              {qds.map(qd => <Option key={qd.id} value={qd.id}>{qd.soQD}</Option>)}
            </Select>
          </Form.Item>
          {fields.map(field => (
            <Form.Item key={field.id} name={field.name} label={field.name}>
              {field.type === 'string' && <Input />}
              {field.type === 'number' && <Input type="number" />}
              {field.type === 'date' && <DatePicker />}
            </Form.Item>
          ))}
        </Form>
      </Modal>

      {/* Modal kết quả tra cứu */}
      <Modal
        title="Kết quả tra cứu"
        visible={searchModalVisible}
        onCancel={() => setSearchModalVisible(false)}
        footer={null}
      >
        <Table dataSource={searchResults} columns={vanBangColumns} rowKey="id" />
      </Modal>
    </div>
  )
}
