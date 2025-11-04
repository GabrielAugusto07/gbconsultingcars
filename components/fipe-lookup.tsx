"use client"

import React, { useEffect, useState } from "react"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { toast } from "@/hooks/use-toast"

interface Brand {
  nome: string
  codigo: number
}

interface Model {
  nome: string
  codigo: number
}

interface Year {
  nome: string
  codigo: string
}

interface FipeLookupProps {
  onPriceChange?: (price: string | null) => void
}

const API_BASE = "https://parallelum.com.br/fipe/api/v1"

export function FipeLookup({ onPriceChange }: FipeLookupProps) {
  const [brands, setBrands] = useState<Brand[]>([])
  const [models, setModels] = useState<Model[]>([])
  const [years, setYears] = useState<Year[]>([])

  const [brand, setBrand] = useState<string>("")
  const [model, setModel] = useState<string>("")
  const [year, setYear] = useState<string>("")

  const [loading, setLoading] = useState(false)
  const [price, setPrice] = useState<string | null>(null)

  // Lista das marcas mais populares no Brasil (especialmente Sudeste)
  const POPULAR_BRANDS = [
    { nome: "FIAT", codigo: 21 },
    { nome: "VOLKSWAGEN", codigo: 59 },
    { nome: "CHEVROLET", codigo: 23 },
    { nome: "HYUNDAI", codigo: 26 },
    { nome: "TOYOTA", codigo: 56 },
    { nome: "HONDA", codigo: 25 },
    { nome: "JEEP", codigo: 29 },
    { nome: "RENAULT", codigo: 48 },
    { nome: "FORD", codigo: 22 },
    { nome: "NISSAN", codigo: 43 },
    { nome: "MERCEDES-BENZ", codigo: 41 },
    { nome: "BMW", codigo: 7 },
    { nome: "AUDI", codigo: 6 },
    { nome: "MITSUBISHI", codigo: 42 },
    { nome: "PEUGEOT", codigo: 44 },
    { nome: "CITROEN", codigo: 13 },
    { nome: "KIA", codigo: 31 },
    { nome: "LAND ROVER", codigo: 33 },
    { nome: "VOLVO", codigo: 58 },
    { nome: "RAM", codigo: 47 }
  ]

  useEffect(() => {
    setBrands(POPULAR_BRANDS)
  }, [])

  useEffect(() => {
    if (!brand) return
    let mounted = true
    ;(async () => {
      try {
        const res = await fetch(`${API_BASE}/carros/marcas/${brand}/modelos`)
        if (!res.ok) throw new Error("Falha ao carregar modelos")
        const data = await res.json()
        // API returns { modelos: [], anos: [] }
        let modelos: Model[] = data.modelos ?? data

        // Reordenar modelos mais populares primeiro baseado na marca
        if (mounted) {
          switch(brand) {
            case "21": // FIAT
              modelos = sortPopularFirst(modelos, ["ARGO", "MOBI", "PULSE", "STRADA", "TORO", "CRONOS", "FASTBACK"])
              break
            case "59": // VW
              modelos = sortPopularFirst(modelos, ["GOL", "POLO", "T-CROSS", "NIVUS", "VIRTUS", "TAOS", "AMAROK"])
              break
            case "23": // CHEVROLET
              modelos = sortPopularFirst(modelos, ["ONIX", "TRACKER", "CRUZE", "S10", "MONTANA", "SPIN"])
              break
            case "26": // HYUNDAI
              modelos = sortPopularFirst(modelos, ["HB20", "CRETA", "HB20S", "TUCSON", "SANTA FE"])
              break
            case "56": // TOYOTA
              modelos = sortPopularFirst(modelos, ["COROLLA", "HILUX", "YARIS", "COROLLA CROSS", "SW4"])
              break
            case "25": // HONDA
              modelos = sortPopularFirst(modelos, ["CITY", "HR-V", "CIVIC", "WR-V", "CR-V", "FIT"])
              break
            case "29": // JEEP
              modelos = sortPopularFirst(modelos, ["RENEGADE", "COMPASS", "COMMANDER", "WRANGLER"])
              break
          }
          setModels(modelos)
        }
      } catch (err) {
        console.error(err)
        toast({ title: "Erro", description: "Não foi possível carregar modelos FIPE." })
      }
    })()
    return () => {
      mounted = false
    }
  }, [brand])

  // Função auxiliar para ordenar modelos populares primeiro
  const sortPopularFirst = (models: Model[], popularNames: string[]) => {
    return models.sort((a, b) => {
      const aPopularIndex = popularNames.findIndex(name => a.nome.toUpperCase().includes(name))
      const bPopularIndex = popularNames.findIndex(name => b.nome.toUpperCase().includes(name))
      
      if (aPopularIndex === -1 && bPopularIndex === -1) return 0
      if (aPopularIndex === -1) return 1
      if (bPopularIndex === -1) return -1
      return aPopularIndex - bPopularIndex
    })
  }

  useEffect(() => {
    if (!brand || !model) return
    let mounted = true
    ;(async () => {
      try {
        const res = await fetch(`${API_BASE}/carros/marcas/${brand}/modelos/${model}/anos`)
        if (!res.ok) throw new Error("Falha ao carregar anos")
        const data: Year[] = await res.json()
        if (mounted) setYears(data)
      } catch (err) {
        console.error(err)
        toast({ title: "Erro", description: "Não foi possível carregar anos FIPE." })
      }
    })()
    return () => {
      mounted = false
    }
  }, [brand, model])

  const consultPrice = async () => {
    if (!brand || !model || !year) {
      toast({ title: "Preencha todos os campos", description: "Selecione marca, modelo e ano." })
      return
    }

    setLoading(true)
    setPrice(null)
    try {
      const res = await fetch(`${API_BASE}/carros/marcas/${brand}/modelos/${model}/anos/${year}`)
      if (!res.ok) throw new Error("Falha ao consultar preço")
      const data = await res.json()
      const valor: string = data.Valor ?? data.valor ?? null
      setPrice(valor)
      onPriceChange?.(valor ?? null)
    } catch (err) {
      console.error(err)
      toast({ title: "Erro", description: "Não foi possível consultar o valor FIPE." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-4">
      <div className="grid sm:grid-cols-3 gap-2">
        <div>
          <Label htmlFor="fipe-brand">Marca</Label>
          <select
            id="fipe-brand"
            name="fipe_brand"
            className="w-full rounded-md border px-3 py-2 bg-white text-black"
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value)
              setModel("")
              setYear("")
              setModels([])
              setYears([])
              setPrice(null)
              onPriceChange?.(null)
            }}
          >
            <option value="">Selecione</option>
            {brands.map((b) => (
              <option key={b.codigo} value={b.codigo}>
                {b.nome}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="fipe-model">Modelo</Label>
          <select
            id="fipe-model"
            name="fipe_model"
            className="w-full rounded-md border px-3 py-2 bg-white text-black"
            value={model}
            onChange={(e) => {
              setModel(e.target.value)
              setYear("")
              setYears([])
              setPrice(null)
              onPriceChange?.(null)
            }}
          >
            <option value="">Selecione</option>
            {models.map((m) => (
              <option key={m.codigo} value={m.codigo}>
                {m.nome}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="fipe-year">Ano</Label>
          <select
            id="fipe-year"
            name="fipe_year"
            className="w-full rounded-md border px-3 py-2 bg-white text-black"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option value="">Selecione</option>
            {years.map((y) => (
              <option key={y.codigo} value={y.codigo}>
                {y.nome}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <Button type="button" onClick={consultPrice} disabled={loading} className="w-full">
          {loading ? "Consultando..." : "Consultar Valor na Tabela FIPE"}
        </Button>
        
        {price && (
          <div className="p-4 rounded-lg bg-white text-black border">
            <div className="text-sm font-medium text-gray-500">Valor na Tabela FIPE:</div>
            <div className="text-xl font-bold">{price}</div>
          </div>
        )}
      </div>

      {/* Hidden input so the price is submitted with the form */}
      <input type="hidden" name="fipe_price" value={price ?? ""} />
    </div>
  )
}

export default FipeLookup
