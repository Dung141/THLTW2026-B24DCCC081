export type Employee = {
  id: number
  name: string
  maxCustomerPerDay: number
  workStart: number
  workEnd: number
  workDays: number[]
}

export type Service = {
  id: number
  name: string
  price: number
  duration: number
}

export type Appointment = {
  id: number
  customerName: string
  date: string
  time: number
  employeeId: number
  serviceId: number
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED'
}

export type Review = {
  id: number
  appointmentId: number
  rating: number
  comment: string
  employeeResponse?: string
}