"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/hooks/use-toast"

export interface Address {
  cep?: string
  logradouro?: string
  bairro?: string
  localidade?: string
  uf?: string
}

interface CepInputProps {
  onAddressChange?: (address: Address) => void
  initial?: Address
}

export function CepInput({ onAddressChange, initial }: CepInputProps) {
  const [cep, setCep] = useState(initial?.cep ?? "")
  const [logradouro, setLogradouro] = useState(initial?.logradouro ?? "")
  const [bairro, setBairro] = useState(initial?.bairro ?? "")
  const [localidade, setLocalidade] = useState(initial?.localidade ?? "")
  const [uf, setUf] = useState(initial?.uf ?? "")
  const [loading, setLoading] = useState(false)

  const setAll = (addr: Address) => {
    setCep(addr.cep ?? "")
    setLogradouro(addr.logradouro ?? "")
    setBairro(addr.bairro ?? "")
    setLocalidade(addr.localidade ?? "")
    setUf(addr.uf ?? "")
    onAddressChange?.(addr)
  }

  const fetchCep = async (value?: string) => {
    const raw = (value ?? cep).replace(/\D/g, "")
    if (raw.length !== 8) {
      toast({ title: "CEP inválido", description: "O CEP deve ter 8 dígitos." })
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`https://viacep.com.br/ws/${raw}/json/`)
      if (!res.ok) throw new Error("Falha ao consultar o CEP")
      const data = await res.json()
      if (data.erro) {
        toast({ title: "CEP não encontrado", description: "Verifique o CEP informado." })
        setLoading(false)
        return
      }

      const addr: Address = {
        cep: data.cep,
        logradouro: data.logradouro,
        bairro: data.bairro,
        localidade: data.localidade,
        uf: data.uf,
      }

      setAll(addr)
      toast({ title: "Endereço encontrado", description: "Os campos foram preenchidos automaticamente." })
    } catch (err) {
      console.error(err)
      toast({ title: "Erro", description: "Não foi possível buscar o CEP." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-4">
      <div className="grid sm:grid-cols-3 gap-2 items-end">
        <div className="col-span-2">
          <Label htmlFor="cep">CEP</Label>
          <Input
            id="cep"
            name="cep"
            value={cep}
            onChange={(e) => setCep(e.target.value)}
            placeholder="Ex: 01001-000"
            inputMode="numeric"
            required
          />
        </div>

        <div>
          <Button type="button" className="w-full" onClick={() => fetchCep()} disabled={loading}>
            {loading ? "Buscando..." : "Buscar CEP"}
          </Button>
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="logradouro">Logradouro</Label>
        <Input id="logradouro" name="logradouro" value={logradouro} onChange={(e) => setLogradouro(e.target.value)} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="bairro">Bairro</Label>
        <Input id="bairro" name="bairro" value={bairro} onChange={(e) => setBairro(e.target.value)} />
      </div>

      <div className="grid sm:grid-cols-2 gap-2">
        <div>
          <Label htmlFor="localidade">Cidade</Label>
          <Input id="localidade" name="localidade" value={localidade} onChange={(e) => setLocalidade(e.target.value)} />
        </div>

        <div>
          <Label htmlFor="uf">Estado</Label>
          <Input id="uf" name="uf" value={uf} onChange={(e) => setUf(e.target.value)} />
        </div>
      </div>
    </div>
  )
}

export default CepInput
