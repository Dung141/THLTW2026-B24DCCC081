import {
  vanbangs,
  sos,
  qds,
} from "./storage"

export function addVanBang(
  soId: number,
  soHieu: string,
  msv: string,
  name: string,
  birth: string,
  qdId: number,
  extra: any
) {
  const so = sos.find(
    s => s.id === soId
  )

  if (!so) return

  so.current++

  vanbangs.push({
    id: Date.now(),
    soId,
    soVaoSo: so.current,
    soHieu,
    msv,
    name,
    birth,
    qdId,
    extra,
  })
}
