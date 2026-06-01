"use client";
import { useState } from "react";

export default function Installation() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);

      setTimeout(() => setCopied(false), 500);
    } catch (error) {
      console.error("Error al copiar:", error);
    }
  };
  
  return (
    <section className="py-24 bg-surface-container-low relative" id="installation">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-on-surface mb-4">
            Instalación Rápida
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">
            Comienza en segundos. Nomus está disponible en ambos registros de paquetes principales.
          </p>
        </div>
        <div className="bg-surface-container rounded-xl p-2 flex flex-col md:flex-row gap-8 outline outline-1 outline-outline-variant/15">
          {/* .NET */}
          <div className="flex-1 bg-surface-container-lowest rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6 border-b border-surface-container-highest/50 pb-4">
              <span className="material-symbols-outlined text-blue-500 text-3xl">data_object</span>
              <h3 className="text-xl font-headline font-bold">.NET (C#)</h3>
            </div>
            <div className="bg-surface-container/50 rounded p-4 font-mono text-sm flex justify-between items-center group border border-surface-container-highest">
              <code className="text-on-surface">dotnet add package Devjavu.Nomus</code>
              <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity hover:text-blue-500"
              onClick={() => handleCopy("dotnet add package Devjavu.Nomus")}>
                <span className="material-symbols-outlined text-lg">{copied ? 'check' : 'content_copy'}</span>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant mt-4 opacity-70">
              Soporta .NET Standard 2.0+, .NET 6, 7 y 8.
            </p>
          </div>

          <div className="w-px bg-surface-container-highest/50 hidden md:block"></div>

          {/* Node.js */}
          <div className="flex-1 bg-surface-container-lowest rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6 border-b border-surface-container-highest/50 pb-4">
              <span className="material-symbols-outlined text-tertiary text-3xl">javascript</span>
              <h3 className="text-xl font-headline font-bold">Node.js</h3>
            </div>
            <div className="bg-surface-container/50 rounded p-4 font-mono text-sm flex justify-between items-center group border border-surface-container-highest">
              <code className="text-on-surface">npm install nomus</code>
              <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity hover:text-tertiary"
              onClick={() => handleCopy("npm install nomus")}>
                <span className="material-symbols-outlined text-lg">{copied ? 'check' : 'content_copy'}</span>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant mt-4 opacity-70">
              Funciona con TypeScript listo para usar.
            </p>
          </div>

          <div className="w-px bg-surface-container-highest/50 hidden md:block"></div>
          
          {/* Nest.js */}
          <div className="flex-1 bg-surface-container-lowest rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6 border-b border-surface-container-highest/50 pb-4">
              <span className="material-symbols-outlined text-primary text-3xl">code</span>
              <h3 className="text-xl font-headline font-bold">Nest.js</h3>
            </div>
            <div className="bg-surface-container/50 rounded p-4 font-mono text-sm flex justify-between items-center group border border-surface-container-highest">
              <code className="text-on-surface">npm install nomus @nestjs/common reflect-metadata</code>
              <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary"
              onClick={() => handleCopy("npm install nomus @nestjs/common reflect-metadata")}>
                <span className="material-symbols-outlined text-lg">{copied ? 'check' : 'content_copy'}</span>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant mt-4 opacity-70">
              Funciona con TypeScript listo para usar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
