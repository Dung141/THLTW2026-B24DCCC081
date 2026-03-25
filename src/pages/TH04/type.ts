export type FieldType =
  | "string"
  | "number"
  | "date"

export interface SoVanBang {
  id: number
  year: number
  current: number
}

export interface QuyetDinh {
  id: number
  soQD: string
  ngay: string
  trichYeu: string
  soId: number
  count: number
}

export interface FieldConfig {
  id: number
  name: string
  type: FieldType
}

export interface VanBang {
  id: number
  soId: number
  soVaoSo: number
  soHieu: string
  msv: string
  name: string
  birth: string
  qdId: number
  extra: Record<string, any>
}
