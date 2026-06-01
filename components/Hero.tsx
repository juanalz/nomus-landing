export default function Hero({ setActiveItem }: { setActiveItem: (item: string) => void }) {
  return (
    <main className="pt-32 pb-20 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-tertiary/10 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-8 z-10 pr-0 lg:pr-12">
          {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-high/70 backdrop-blur-md outline-variant/15 outline outline-1 text-sm font-label text-primary">
            <span className="material-symbols-outlined text-[18px]">verified</span>
            v2.4.0 Ahora Disponible para .NET 8
          </div> */}
          <h1 className="text-5xl md:text-[3.5rem] leading-[1.1] font-headline font-bold tracking-tight text-on-surface">
            Normalización de Strings para <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">
              .NET y Node.js
            </span>
          </h1>
          <p className="text-lg text-on-surface-variant font-body max-w-2xl leading-relaxed">
            Un paquete sin dependencias para detectar y convertir cadenas de forma inteligente entre
            PascalCase, camelCase, snake_case y más. Deja de escribir analizadores regex
            personalizados.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
            <a href="#installation" className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold px-8 py-3.5 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity font-headline shadow-[0_10px_30px_rgba(39,174,155,0.25)]"
            onClick={() => setActiveItem("#installation")}>
              <span className="material-symbols-outlined">download</span>
              <span>Instalar Nomus</span>
            </a>
            {/* <button className="px-8 py-3.5 rounded-lg font-bold text-primary outline outline-1 outline-primary/50 hover:bg-primary/10 transition-colors flex items-center justify-center gap-2 font-headline">
              <span className="material-symbols-outlined">menu_book</span>
              <a href="#documentation">Documentación</a>
            </button> */}
          </div>
          {/* Stats */}
          <div className="flex items-center gap-8 mt-6 pt-6 border-t border-surface-container-highest/50 w-full">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">data_object</span>
              </div>
              <div>
                <div className="text-xl font-bold font-headline text-on-surface">1.8K+</div>
                <div className="text-xs text-on-surface-variant uppercase tracking-wider">
                  Instalaciones de NuGet
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-tertiary">
                <span className="material-symbols-outlined">javascript</span>
              </div>
              <div>
                <div className="text-xl font-bold font-headline text-on-surface">500+</div>
                <div className="text-xs text-on-surface-variant uppercase tracking-wider">
                  Descargas de NPM
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Code Display */}
        <div className="lg:col-span-5 w-full relative z-10">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-primary-container/30 rounded-xl blur opacity-50"></div>
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_30px_60px_rgba(6,14,32,0.6)] outline outline-1 outline-outline-variant/15 relative">
            <div className="flex items-center justify-between px-4 py-3 bg-surface-container/50 border-b border-surface-container-highest/30">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-surface-container-highest"></div>
                <div className="w-3 h-3 rounded-full bg-surface-container-highest"></div>
                <div className="w-3 h-3 rounded-full bg-surface-container-highest"></div>
              </div>
              <div className="text-xs font-mono text-on-surface-variant/70">Program.cs</div>
              <div className="w-9"></div>
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
              <pre>
                <code className="text-secondary">
                  <span className="text-primary">using</span>
                  {" Devjavu.Nomus;\n\n"}
                  <span className="text-surface-variant/50">{"// Autodetecta formato de entrada\n"}</span>
                  <span className="text-primary">string</span>
                  {" input = "}
                  <span className="text-tertiary">{'"api_response_data"'}</span>
                  {";\n\n"}
                  <span className="text-primary-container">Console</span>
                  {".WriteLine(Naming.ToPascalCase(input));\n"}
                  <span className="text-tertiary/70">{"/* Salida: ApiResponseData */\n\n"}</span>
                  <span className="text-primary-container">Console</span>
                  {".WriteLine(Naming.ToCamelCase(input));\n"}
                  <span className="text-tertiary/70">{"/* Salida: apiResponseData */\n\n"}</span>
                  <span className="text-primary-container">Console</span>
                  {".WriteLine(Naming.ToKebabCase(input));\n"}
                  <span className="text-tertiary/70">{"/* Salida: api-response-data */"}</span>
                </code>
              </pre>
            </div>
          </div>
          {/* Floating chip */}
          <div className="absolute -bottom-4 -right-4 bg-tertiary/20 backdrop-blur-xl border border-tertiary/30 text-tertiary px-4 py-2 rounded-full font-mono text-xs flex items-center gap-2 shadow-lg">
            <span className="material-symbols-outlined text-[14px]">check_circle</span>
            Cero Dependencias
          </div>
        </div>
      </div>
    </main>
  );
}
