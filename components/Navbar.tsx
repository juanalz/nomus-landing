'use client'
import { useState } from 'react';
import Image from 'next/image';
import styles from './Navbar.module.css'
import logo from '../public/img/logo-nms.png';

export default function Navbar({ activeItem, setActiveItem }: { activeItem: string, setActiveItem: (item: string) => void }) {  
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/70 backdrop-blur-xl shadow-[0_20px_40px_rgba(6,14,32,0.4)]">
      <div className={`flex ${styles['gap-27']} items-center max-w-7xl mx-auto px-6 py-4`}>
        <div className="flex items-center gap-2 text-2xl font-bold text-slate-50 tracking-tighter font-headline">
          <a href="#" onClick={() => setActiveItem("#")}>
            <Image className={styles.logo} src={logo} alt="logo" />
          </a>
        </div>
        <div className="hidden md:flex items-center gap-8 font-[Space_Grotesk] tracking-tight">
          {['#features|Características','#installation|Instalación', 'https://github.com/devalz/nomus|GitHub'].map(item => {
            const [href, label] = item.split('|')
            return (
              <a className={`${activeItem === href ? 'text-primary font-semibold border-b-2 border-primary pb-1' : 'text-slate-400'} hover:text-slate-100 transition-colors hover:bg-slate-800/50 rounded-lg px-3 py-1`}
               key={href} href={href} {...(href.startsWith('http') ? { target: "_blank" } : {})} onClick={() => setActiveItem(href)}>{label}</a>
            )
          })}
          {/* <a
            className="text-slate-400 hover:text-slate-100 transition-colors hover:bg-slate-800/50 rounded-lg px-3 py-1"
            href="#docs"
          >
            Documentación
          </a> */}
        </div>
        {/* <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold px-6 py-2 rounded-lg scale-95 active:scale-90 transition-transform font-headline shadow-[0_10px_20px_rgba(39,174,155,0.2)]">
          Comenzar
        </button> */}
      </div>
      <div className="h-px w-full bg-slate-900/40"></div>
    </nav>
  );
}
