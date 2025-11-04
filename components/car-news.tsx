"use client"

import React, { useEffect, useState } from "react"

interface NewsItem {
  title: string
  link?: string
  source?: string
}

const RSS_SOURCES = [
  { url: "https://quatrorodas.abril.com.br/feed/", name: "Quatro Rodas" },
  { url: "https://autoesporte.globo.com/rss/", name: "AutoEsporte" },
]

export function CarNews() {
  const [items, setItems] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true

    const fetchFeeds = async () => {
      setLoading(true)
      setError(null)
      try {
        const all: NewsItem[] = []

        await Promise.all(
          RSS_SOURCES.map(async (src) => {
            try {
              // Use AllOrigins to avoid CORS issues
              const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(src.url)}`)
              if (!res.ok) return
              const text = await res.text()
              const parser = new DOMParser()
              const doc = parser.parseFromString(text, "application/xml")
              const xmlItems = Array.from(doc.querySelectorAll("item"))

              xmlItems.forEach((it) => {
                const titleEl = it.querySelector("title")
                const linkEl = it.querySelector("link")
                const title = titleEl?.textContent?.trim() ?? "(sem título)"
                const link = linkEl?.textContent?.trim() ?? undefined
                all.push({ title, link, source: src.name })
              })
            } catch (e) {
              console.warn("Failed to fetch feed", src.url, e)
            }
          })
        )

        // Keep unique titles (preserve order). Don't artificially limit the number of items;
        // the component uses a fixed max-height with vertical scroll so the user can browse more.
        const unique: NewsItem[] = []
        const seen = new Set<string>()
        for (const it of all) {
          if (!seen.has(it.title)) {
            unique.push(it)
            seen.add(it.title)
          }
        }

        if (mounted) setItems(unique)
      } catch (err) {
        console.error(err)
        if (mounted) setError("Não foi possível carregar as notícias.")
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchFeeds()

    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="w-full bg-white rounded-lg p-6 text-sm text-slate-900 border border-gray-200 shadow-md transition-all">
      <div className="flex items-center justify-between mb-6">
        <strong className="text-sm uppercase tracking-wide font-semibold">Últimas Notícias do Mercado Automotivo</strong>
        <button
          aria-label="Atualizar notícias"
          onClick={() => {
            setItems([])
            setLoading(true)
            setError(null)
            ;(async () => {
              try {
                const all: NewsItem[] = []
                await Promise.all(
                  RSS_SOURCES.map(async (src) => {
                    try {
                      const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(src.url)}`)
                      if (!res.ok) return
                      const text = await res.text()
                      const parser = new DOMParser()
                      const doc = parser.parseFromString(text, "application/xml")
                      const xmlItems = Array.from(doc.querySelectorAll("item"))
                      xmlItems.forEach((it) => {
                        const titleEl = it.querySelector("title")
                        const linkEl = it.querySelector("link")
                        const title = titleEl?.textContent?.trim() ?? "(sem título)"
                        const link = linkEl?.textContent?.trim() ?? undefined
                        all.push({ title, link, source: src.name })
                      })
                    } catch (e) {
                      console.warn("Failed to fetch feed", src.url, e)
                    }
                  })
                )
                const unique: NewsItem[] = []
                const seen = new Set<string>()
                for (const it of all) {
                  if (!seen.has(it.title)) {
                    unique.push(it)
                    seen.add(it.title)
                  }
                }
                setItems(unique)
              } catch (e) {
                console.error(e)
                setError("Não foi possível carregar as notícias.")
              } finally {
                setLoading(false)
              }
            })()
          }}
          className="text-xs text-slate-500 hover:text-slate-700 transition-colors"
        >
          {loading ? "..." : "⟳"}
        </button>
      </div>

      <div className="relative">
        {error ? (
          <div className="text-xs text-red-600 p-4">{error}</div>
        ) : loading ? (
          <div className="text-xs text-slate-600 p-4">Carregando...</div>
        ) : items.length === 0 ? (
          <div className="text-xs text-slate-600 p-4">Nenhuma notícia disponível</div>
        ) : (
          <div className="max-h-[200px] overflow-y-auto pr-2 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400">
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((it, idx) => (
                <li key={idx} className="group border-b border-gray-200 last:border-0 pb-3 last:pb-0">
                  {it.link ? (
                    <a
                      href={it.link}
                      target="_blank"
                      rel="noreferrer"
                      className="block group-hover:bg-gray-50 rounded-lg transition-all p-2 -m-2"
                    >
                      <div className="text-slate-900 font-medium leading-snug mb-2 group-hover:text-sky-600 transition-colors">
                        {it.title}
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2">
                        <span className="font-medium bg-gray-100 text-slate-700 px-2 py-0.5 rounded">{it.source}</span>
                        <span className="group-hover:translate-x-1 transition-transform text-slate-600">Ler matéria →</span>
                      </div>
                    </a>
                  ) : (
                    <div className="p-2 -m-2">
                      <div className="text-slate-900 font-medium leading-snug mb-2">{it.title}</div>
                      <div className="text-[11px] text-slate-500">
                        <span className="bg-gray-100 text-slate-700 px-2 py-0.5 rounded">{it.source}</span>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default CarNews
