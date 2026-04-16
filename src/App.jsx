import React from 'react';

const App = () => {
  const handleRedirect = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* Header com Logo e Menu */}
      <header className="max-w-7xl mx-auto flex justify-between items-center p-6">
        <div className="flex items-center gap-3"> {/* Aumentei um pouco o gap para dar respiro */}
  <img 
    src="..\assets\2.png" 
    alt="Logo" 
    className="w-12 h-auto rounded" // Define largura de 48px e mantém a proporção
  />
  <span className="text-4xl font-extrabold text-blue-900 tracking-tight">
    Agile RiseUp
  </span>
</div>
        {/*<nav className="hidden md:flex gap-6 text-blue-600 font-medium">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Sobre Nós</a>
          <a href="#" className="hover:underline">Projetos</a>
          <a href="#" className="hover:underline">Blog</a>
          <a href="#" className="hover:underline">Contato</a>
        </nav>*/}
      </header>

      {/* Hero Section */}
      <section className="text-center py-16 px-4">
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">
          Sua Jornada em QA Começa Aqui: <br/>
          <span className="text-blue-600">Projetos Agile RiseUp</span>
        </h1>
        <p className="max-w-2xl mx-auto text-gray-500 text-lg mb-12">
          Transforme teoria em prática e conquiste sua primeira oportunidade como QA Júnior.
        </p>

        {/* Grid de Conteúdo (Lado a Lado) */}
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 text-left items-center bg-white p-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Por que participar?</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-8">
              <li><strong>Experiência Prática:</strong> Atue em desafios reais.</li>
              <li><strong>Crescimento Acelerado:</strong> Aprenda fluxos de mercado.</li>
              <li><strong>Networking:</strong> Conecte-se com profissionais.</li>
            </ul>

            <h3 className="text-2xl font-bold mb-4">Perfil que buscamos:</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Iniciantes com desejo de aprendizado.</li>
              <li>Perfil analítico e proativo.</li>
              <li>Conhecimento básico em testes.</li>
            </ul>
          </div>
          
          <div className="flex justify-center">
            {/* Espaço para a imagem/ilustração da direita */}
            <div className="w-full h-64 bg-blue-50 rounded-2xl flex items-center justify-center text-6xl shadow-inner">
              🖥️🔍
            </div>
          </div>
        </div>

        {/* Botões - O Ponto de Partida */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-10 text-slate-800">Escolha o seu ponto de partida:</h2>
          <div className="flex flex-col md:flex-row justify-center gap-8 px-4">
            
            <div className="flex-1 max-w-sm">
              <button 
                onClick={() => handleRedirect('https://forms.gle/HyAfcHCdzRjXBPpJ7')}
                className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-bold py-4 rounded-xl text-xl shadow-lg transition-transform hover:scale-105"
              >
                Quero ser Voluntário
              </button>
              <p className="text-xs text-gray-500 mt-2 italic">*(Cadastre-se para colaborar nos projetos)</p>
            </div>

            <div className="flex-1 max-w-sm">
              <button 
                onClick={() => handleRedirect('https://forms.gle/KgZwr4mSh5ihsbiY7')}
                className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-bold py-4 rounded-xl text-xl shadow-lg transition-transform hover:scale-105"
              >
                Iniciar Teste de Avaliação
              </button>
              <p className="text-xs text-gray-500 mt-2 italic">*(Faça nossa avaliação técnica agora)</p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer simples */}
      <footer className="border-t py-8 mt-12 text-center text-sm text-gray-400">
        <p>Copyright © Agile RiseUp</p>
      </footer>
    </div>
  );
};

export default App;