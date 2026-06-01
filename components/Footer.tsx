import Image from 'next/image';
import styles from '../app/page.module.css'
import logo from '../public/img/logo-nomus.png';

export default function Footer({ setActiveItem }: { setActiveItem: (item: string) => void }) {
  return (
    <footer className="w-full py-12 mt-20 bg-slate-950">
      <div className="h-px w-full bg-slate-900 mb-12"></div>
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-6 gap-8">
        <div className="flex flex-col gap-2 items-center md:items-start">
          <div className="text-xl font-bold text-slate-200 font-headline flex items-center gap-2">
            <a href="#" className={styles.footerLogo} onClick={() => setActiveItem("#")}>
              <Image className={styles.logoFooter} src={logo} alt="logo" />
            </a>
          </div>
          <div className="font-[Inter] text-sm text-slate-500">
            © 2026 Nomus. Powered by <a href="https://devalz.github.io/devjavu/" target="_blank">devjavu</a>.
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-6 font-[Inter] text-sm">
          <a className="text-slate-500 hover:text-primary transition-colors opacity-80 hover:opacity-100" href="https://github.com/devalz/nomus.js" target="_blank">
            GitHub
          </a>
          <a className="text-slate-500 hover:text-primary transition-colors opacity-80 hover:opacity-100" href="https://www.nuget.org/packages/Devjavu.Nomus" target="_blank">
            NuGet
          </a>
          <a className="text-slate-500 hover:text-primary transition-colors opacity-80 hover:opacity-100" href="https://www.npmjs.com/package/nomus" target="_blank">
            NPM
          </a>
          {/* <a className="text-slate-500 hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">
            Documentación
          </a>
          <a className="text-slate-500 hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">
            Privacidad
          </a> */}
        </div>
      </div>
    </footer>
  );
}
