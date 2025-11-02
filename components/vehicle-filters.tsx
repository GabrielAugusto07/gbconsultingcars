"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function VehicleFilters() {
  const [priceRange, setPriceRange] = useState([100000, 600000])
  const [yearRange, setYearRange] = useState([2018, 2023])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <Card className="border-0 shadow-md">
      <CardHeader>
        <CardTitle className="text-lg">Filtros</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Buscar</label>
          <Input type="text" placeholder="Digite marca, modelo..." className="bg-white" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Marca</label>
          <Select>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Todas as marcas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mercedes">Mercedes-Benz</SelectItem>
              <SelectItem value="bmw">BMW</SelectItem>
              <SelectItem value="audi">Audi</SelectItem>
              <SelectItem value="land-rover">Land Rover</SelectItem>
              <SelectItem value="volvo">Volvo</SelectItem>
              <SelectItem value="porsche">Porsche</SelectItem>
              <SelectItem value="jeep">Jeep</SelectItem>
              <SelectItem value="toyota">Toyota</SelectItem>
              <SelectItem value="honda">Honda</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Modelo</label>
          <Select disabled>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Selecione a marca primeiro" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="c180">C 180</SelectItem>
              <SelectItem value="x3">X3</SelectItem>
              <SelectItem value="q5">Q5</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-medium text-gray-700">Faixa de Ano</label>
          <Slider
            defaultValue={yearRange}
            min={2010}
            max={2023}
            step={1}
            onValueChange={(value) => setYearRange(value as number[])}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>{yearRange[0]}</span>
            <span>{yearRange[1]}</span>
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-medium text-gray-700">Faixa de Preço</label>
          <Slider
            defaultValue={priceRange}
            min={50000}
            max={1000000}
            step={10000}
            onValueChange={(value) => setPriceRange(value as number[])}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>{formatCurrency(priceRange[0])}</span>
            <span>{formatCurrency(priceRange[1])}</span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Combustível</label>
          <Select>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="gasolina">Gasolina</SelectItem>
              <SelectItem value="diesel">Diesel</SelectItem>
              <SelectItem value="flex">Flex</SelectItem>
              <SelectItem value="hibrido">Híbrido</SelectItem>
              <SelectItem value="eletrico">Elétrico</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Transmissão</label>
          <Select>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="automatico">Automático</SelectItem>
              <SelectItem value="manual">Manual</SelectItem>
              <SelectItem value="semi-automatico">Semi-automático</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Cor</label>
          <Select>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Todas as cores" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="preto">Preto</SelectItem>
              <SelectItem value="branco">Branco</SelectItem>
              <SelectItem value="prata">Prata</SelectItem>
              <SelectItem value="cinza">Cinza</SelectItem>
              <SelectItem value="vermelho">Vermelho</SelectItem>
              <SelectItem value="azul">Azul</SelectItem>
              <SelectItem value="verde">Verde</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3 pt-4">
          <Button className="w-full bg-slate-900 hover:bg-slate-800">Aplicar Filtros</Button>
          <Button variant="outline" className="w-full">
            Limpar Filtros
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
