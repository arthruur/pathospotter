import Link from 'next/link';
import React from 'react';
import Image from 'next/image';
import { Mail } from 'lucide-react';
/**
 * Componente da página de Recuperação de Senha.
 */
export default function RecoverPasswordPage() {
  return (
    <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-lg">
      {/* Cabeçalho */}
      <div className="text-center">
        <div className="flex flex-col items-center text-center">
            <Image
                src="/logo.png"
                alt="Logo PathoSpotter"
                width={300}
                height={50}
                priority
            />
        </div>
        
        <h1 className="mt-3 text-[20px] font-bold text-gray-900">
          Recuperar Senha
        </h1>
        <p className="mt-2 text-gray-600">
          Digite seu e-mail para receber o link de redefinição.
        </p>
      </div>

      {/* Formulário */}
      <form className="space-y-6">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[#702331]"
          >
            E-mail
          </label>
          {/* 2. Container relativo para posicionar o ícone */}
          <div className="relative mt-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Mail className="h-5 w-5 text-[#702331]" aria-hidden="true" />
            </div>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              // 3. Adicionado padding à esquerda (pl-10) para dar espaço ao ícone
              className="block w-full rounded-md border-[#702331]-300 p-3 pl-10 shadow-sm focus:border-[#702331] focus:ring-[#702331] dark:border-gray-600 dark:bg-white dark:text-[#702331]"
              placeholder="seu@email.com"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-[#702331] py-3 px-4 text-white shadow-md transition hover:bg-[#5a1c27] focus:outline-none focus:ring-2 focus:ring-[#702331] focus:ring-offset-2"
        >
          Enviar link de recuperação
        </button>
      </form>

      {/* Link de apoio */}
      <div className="text-center text-sm">
        <Link
          href="/login"
          className="font-medium text-[#702331] hover:underline"
        >
          Lembrou a senha? Voltar para o Login
        </Link>
      </div>
    </div>
  );
}
