// Diz pro Next.js que esse componente roda no browser (precisa pra usar useState, useEffect, etc)
"use client"

import { createClient } from "@/lib/supabase"
import { useEffect, useState } from "react"

export default function Dashboard() {
  const [nome, setNome] = useState("")        // guarda o nome do usuário quando vier do Supabase
  const [loading, setLoading] = useState(true) // controla se ainda tá buscando os dados (começa true)

  const supabase = createClient() // abre a conexão com o banco (nosso porteiro do lib/supabase.ts)

  // useEffect = roda uma vez quando o componente aparece na tela
  // o [] no final significa "roda só na primeira vez, não fica repetindo"
  useEffect(() => {

    // função async dentro do useEffect porque o useEffect não pode ser async diretamente
    async function getUser() {
      const { data } = await supabase.auth.getUser() // busca o usuário logado no Supabase

      // pega o display_name do usuário
      // o || significa "se esse valor for vazio, tenta o próximo"
      // ordem de prioridade: display_name → email → string vazia
      setNome(data.user?.user_metadata?.display_name || data.user?.email || "")

      setLoading(false) // terminou de buscar, desliga o loading
    }

    getUser() // chama a função
  }, []) // [] = roda só uma vez quando o componente monta

  // se ainda tá carregando, mostra tela de loading
  // o "return" aqui interrompe o resto do componente
  if (loading) return (
  <section className="flex justify-center items-center h-screen">
    <div className="h-8 w-48 bg-gray-300 rounded-full animate-pulse"/>
  </section>
)

  // se já carregou, mostra o nome do usuário
  return (
    <section className="flex justify-center items-center h-screen">
      <h1>Olá, {nome}! ✅</h1>
    </section>
  )
}