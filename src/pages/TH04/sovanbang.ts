import { sos } from "./storage"

export function addSo(year: number) {
  sos.push({
    id: Date.now(),
    year,
    current: 0,
  })
}
