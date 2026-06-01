
import styles from '../app/page.module.css'

export default function Features() {
  return (
    <section className="py-24 bg-surface relative" id="features">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-on-surface mb-4">
            ¿Por qué Nomus?
          </h2>
          <p className="text-on-surface-variant max-w-2xl text-lg">
            Construido para la precisión. Diseñado para ser ignorado una vez instalado.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1: Large */}
          <div className="md:col-span-2 bg-surface-container-low rounded-xl p-8 outline outline-1 outline-outline-variant/15 flex flex-col justify-between overflow-hidden relative group hover:bg-surface-container transition-colors duration-500">
            <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-colors"></div>
            <div className="z-10 mb-12">
              <div className="w-12 h-12 rounded-lg bg-primary/20 text-primary flex items-center justify-center mb-6">
                <span className="material-symbols-outlined">model_training</span>
              </div>
              <h3 className="text-2xl font-headline font-bold mb-3">
                Inteligencia de Autodetección
              </h3>
              <p className="text-on-surface-variant max-w-md">
                Nomus no necesita conocer el formato de entrada. Analiza la cadena, la divide
                basándose en límites (espacios, guiones bajos, cambios de mayúsculas) y la
                vuelve a ensamblar perfectamente.
              </p>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-4 z-10 flex flex-wrap gap-3">
              <div className="bg-secondary-container/50 text-on-secondary px-3 py-1.5 rounded-full font-mono text-xs border border-secondary-container">
                my_ugly-String_format
              </div>
              <span className="material-symbols-outlined text-outline self-center">
                arrow_right_alt
              </span>
              <div className="bg-primary/20 text-primary border border-primary/30 px-3 py-1.5 rounded-full font-mono text-xs">
                MyUglyStringFormat
              </div>
            </div>
          </div>

          {/* Feature 2: Small */}
          <div className="bg-surface-container-low rounded-xl p-8 outline outline-1 outline-outline-variant/15 flex flex-col group hover:bg-surface-container transition-colors duration-500">
            <div className="w-12 h-12 rounded-lg bg-tertiary/20 text-tertiary flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">speed</span>
            </div>
            <h3 className="text-2xl font-headline font-bold mb-3">Cero Sobrecarga</h3>
            <p className="text-on-surface-variant text-sm flex-1">
              Sin dependencias externas. Nomus utiliza procesamiento basado en tramos (span)
              altamente optimizado en .NET y manipulación de cadenas nativa en Node para garantizar
              una ejecución en submilisegundos.
            </p>
          </div>

          {/* Feature 3: Small */}
         <div className="bg-surface-container-low rounded-xl p-8 outline outline-1 outline-outline-variant/15 flex flex-col group hover:bg-surface-container transition-colors duration-500">
            <div className="z-10 mb-9">
              <div className="w-12 h-12 rounded-lg bg-primary-container/30 text-primary-container flex items-center justify-center mb-6">
                <span className="material-symbols-outlined">api</span>
              </div>
              <h3 className="text-2xl font-headline font-bold mb-3">
                Superficies de API Idénticas
              </h3>
              <p className="text-on-surface-variant">
                Ya sea que estés escribiendo un backend en C#, Node.js o en Nest.js, el modelo
                mental sigue siendo exactamente el mismo. Cambia de contexto sin fricción.
              </p>
            </div>
            <div className="flex-1 w-full bg-surface-container-lowest rounded-lg p-4 font-mono text-sm space-y-4 border border-surface-container-highest/50">
              <div>
                <div className="text-xs text-outline mb-1">{"// .NET"}</div>
                <div className="text-secondary">
                  {"Naming."}
                  <span className="text-primary">ToCamelCase</span>
                  {"("}
                  <span className="text-tertiary">{'"Hello World"'}</span>
                  {")"}
                </div>
              </div>
              <div className="h-px bg-surface-container-highest/50"></div>
              <div>
                <div className="text-xs text-outline mb-1">{"// Node.js y Nest.js"}</div>
                <div className="text-secondary">
                  {"nomus."}
                  <span className="text-primary">toCamelCase</span>
                  {"("}
                  <span className="text-tertiary">{'"Hello World"'}</span>
                  {")"}
                </div>
              </div>
            </div>
          </div>

          {/* Feature 4: Large */}
          <div className='md:col-span-2 bg-surface-container-low rounded-xl p-8 outline outline-1 outline-outline-variant/15 items-center gap-8 group hover:bg-surface-container transition-colors duration-500'>
            <div className="flex flex-col md:flex-row">
              <div className={`flex-1`}>
                <div className="w-12 h-12 rounded-lg bg-primary-container/30 text-primary-container flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined">all_inclusive</span>
                </div>
                <h3 className="text-2xl font-headline font-bold mb-3">Formatos Universales</h3>
                <ul className="space-y-3 text-sm text-on-surface-variant font-mono mt-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> UPPERCASE
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> lowercase
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> PascalCase
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> camelCase
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> snake_case
                  </li>
                </ul>
              </div>
              <div className={`flex-1 ${styles['mt-15']}`}>
                <ul className="space-y-3 text-sm text-on-surface-variant font-mono mt-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> SCREAMING_SNAKE_CASE
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> kebab-case
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> UPPER_SNAKE_CASE
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Title Case
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Train-Case
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-on-surface-variant mt-8">
              No solo convierte a estos formatos, también detecta automáticamente el formato de entrada.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
