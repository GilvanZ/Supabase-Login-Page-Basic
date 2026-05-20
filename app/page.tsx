// Diz pro Next.js que esse componente roda no browser (precisa pra usar useState, eventos, etc)
"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function Home() {
  // useState = variável reativa, toda vez que muda o React re-renderiza a tela
  // [valorAtual, funçãoParaAtualizar] = useState(valorInicial)
  const [email, setEmail] = useState("")       // guarda o que o usuário digita no email
  const [password, setPassword] = useState("") // guarda o que o usuário digita na senha
  const [error, setError] = useState("")       // guarda a mensagem de erro se o login falhar

  const router = useRouter()       // GPS do Next.js, serve pra redirecionar de página
  const supabase = createClient()  // abre a conexão com o banco (nosso porteiro do lib/supabase.ts)

  // Função que dispara quando o usuário clica em Submit
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault() // impede o form de recarregar a página (comportamento padrão do HTML)

    // Manda email e senha pro Supabase verificar
    // desestrutura a resposta pegando só o "error" — se vier null, deu certo
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message) // se deu erro, guarda a mensagem pra mostrar na tela
    } else {
      router.push("/dashboard") // se deu certo, redireciona pro dashboard
    }
  }

  return (
    <section className="flex justify-center items-center h-screen">
      <div className="border-1 rounded-2xl text-center flex-col items-center justify-center">

        {/* onSubmit chama o handleSubmit quando o botão é clicado */}
        <form onSubmit={handleSubmit} className="p-1">

          <input
            className="text-center flex"
            placeholder="Login"
            value={email}                          // valor controlado pelo useState
            onChange={(e) => setEmail(e.target.value)} // atualiza o estado a cada tecla
          />

          <input
            className="text-center"
            placeholder="Password"
            type="password"                            // esconde os caracteres
            value={password}                           // valor controlado pelo useState
            onChange={(e) => setPassword(e.target.value)} // atualiza o estado a cada tecla
          />

          {/* Só mostra o erro se a variável error não estiver vazia */}
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button className="flex hover:cursor-pointer" type="submit">Submit</button>
        </form>

      </div>
    </section>
  )
}