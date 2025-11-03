import React from 'react';

/**
 * Layout de tela dividida para as páginas de autenticação.
 * Metade da tela exibe uma imagem de fundo com texto e a outra metade
 * renderiza o conteúdo da página de autenticação (login, etc.).
 * Em telas pequenas, a imagem é ocultada e o formulário ocupa a largura total.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen w-full bg-white dark:bg-white">
      {/* Coluna da Imagem (Esquerda) - Escondida em telas pequenas (lg:flex) */}
      <div className="relative hidden lg:flex lg:w-1/2">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2940&auto=format&fit=crop')",
          }}
        />
      </div>

      {/* Coluna do Formulário (Direita) */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-4">
        {/* O conteúdo da página (login/page.tsx ou recover-password/page.tsx) é renderizado aqui */}
        {children}
      </div>
    </main>
  );
}

