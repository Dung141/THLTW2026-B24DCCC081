import { appointments, employees, reviews, services } from "../storage"
import { Employee, Service, Appointment, Review } from "../types"

export { Employee, Service, Appointment, Review }

export function addEmployee(employee: Employee) {
  const exists = employees.some(x => x.id === employee.id)
  if (!exists) {
    employees.push(employee)
  }
  return employee
}

export function updateEmployee(id: number, updates: Partial<Employee>) {
  const emp = employees.find(x => x.id === id)
  if (emp) Object.assign(emp, updates)
  return emp
}

export function deleteEmployee(id: number) {
  const index = employees.findIndex(x => x.id === id)
  if (index > -1) employees.splice(index, 1)
}

export function addService(service: Service) {
  const exists = services.some(x => x.id === service.id)
  if (!exists) {
    services.push(service)
  }
  return service
}

export function updateService(id: number, updates: Partial<Service>) {
  const svc = services.find(x => x.id === id)
  if (svc) Object.assign(svc, updates)
  return svc
}

export function deleteService(id: number) {
  const index = services.findIndex(x => x.id === id)
  if (index > -1) services.splice(index, 1)
}

export function book(appointment: Appointment) {
  const employee = employees.find(e => e.id === appointment.employeeId)
  if (!employee) throw new Error("Employee not found")

  const dayOfWeek = new Date(appointment.date).getDay()
  if (!employee.workDays.includes(dayOfWeek)) throw new Error("Employee not working on this day")

  if (appointment.time < employee.workStart || appointment.time >= employee.workEnd) throw new Error("Time outside work hours")

  const sameDayAppointments = appointments.filter(a => a.date === appointment.date && a.employeeId === appointment.employeeId)
  if (sameDayAppointments.length >= employee.maxCustomerPerDay) throw new Error("Employee at max capacity")

  const conflict = appointments.some(
    x =>
      x.date === appointment.date &&
      x.time === appointment.time &&
      x.employeeId === appointment.employeeId &&
      x.status !== 'CANCELLED'
  )

  if (conflict) throw new Error("Time slot already booked")

  appointments.push(appointment)
  return appointment
}

export function updateAppointmentStatus(id: number, status: Appointment['status']) {
  const appt = appointments.find(x => x.id === id)
  if (appt) appt.status = status
  return appt
}

export function addReview(review: Review) {
  const appt = appointments.find(a => a.id === review.appointmentId)
  if (!appt || appt.status !== 'COMPLETED') throw new Error("Can only review completed appointments")
  reviews.push(review)
  return review
}

export function respondToReview(reviewId: number, response: string) {
  const review = reviews.find(r => r.id === reviewId)
  if (review) review.employeeResponse = response
  return review
}

export function avgRating(employeeId: number) {
  const appointmentIds = appointments
    .filter(a => a.employeeId === employeeId && a.status === 'COMPLETED')
    .map(a => a.id)

  const ratings = reviews
    .filter(r => appointmentIds.includes(r.appointmentId))
    .map(r => r.rating)

  if (!ratings.length) return 0
  return ratings.reduce((sum, r) => sum + r, 0) / ratings.length
}

export function countAppointmentsByDate(date: string) {
  return appointments.filter(a => a.date === date).length
}

export function countAppointmentsByMonth(yearMonth: string) { // "2023-03"
  return appointments.filter(a => a.date.startsWith(yearMonth)).length
}

export function revenueByService(serviceId: number) {
  const service = services.find(s => s.id === serviceId)
  if (!service) return 0
  return appointments
    .filter(a => a.serviceId === serviceId && a.status === 'COMPLETED')
    .reduce((sum) => sum + service.price, 0)
}

export function revenueByEmployee(employeeId: number) {
  const employeeAppointments = appointments.filter(a => a.employeeId === employeeId && a.status === 'COMPLETED')
  return employeeAppointments.reduce((sum, a) => {
    const service = services.find(s => s.id === a.serviceId)
    return sum + (service?.price || 0)
  }, 0)
}
