import { fields } from "./storage"

export function addField(
  name: string,
  type: string
) {
  fields.push({
    id: Date.now(),
    name,
    type: type as any,
  })
}

export function updateField(
  id: number,
  name: string,
  type: string
) {
  const field = fields.find(f => f.id === id)
  if (field) {
    field.name = name
    field.type = type as any
  }
}

export function deleteField(id: number) {
  const index = fields.findIndex(f => f.id === id)
  if (index !== -1) {
    fields.splice(index, 1)
  }
}

