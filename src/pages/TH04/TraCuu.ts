import {
  vanbangs,
  qds,
} from "./storage"

export function search(
  soHieu?: string,
  msv?: string,
  name?: string,
  birth?: string
) {
  // Kiểm tra ít nhất 2 tham số được cung cấp
  const params = [soHieu, msv, name, birth].filter(p => p && p.trim() !== '')
  if (params.length < 2) {
    return []
  }

  return vanbangs.filter(v => {
    let matches = 0

    if (soHieu && v.soHieu === soHieu) matches++
    if (msv && v.msv === msv) matches++
    if (name && v.name === name) matches++
    if (birth && v.birth === birth) matches++

    if (matches >= 2) {
      const q = qds.find(x => x.id === v.qdId)
      if (q) q.count++
      return true
    }

    return false
  })
}
