import { qds } from "./storage"

export function addQD(soQD: string, ngay: string, trichYeu: string, soId: number) {
  qds.push({
    id: Date.now(),
    soQD,
    ngay,
    trichYeu,
    soId,
    count: 0,
  })
}
