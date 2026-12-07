"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Linkedin, Twitter, Facebook } from "lucide-react";
import { CONNEXION_CLIENT, espacePartenaires } from "@/lib/espaces";

export default function Footer() {
  const partenaires = espacePartenaires();

  return (
    <footer className="bg-black text-white py-20 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          
          {/* LEFT SIDE: Links (Top) & Brand (Bottom) */}
          <div className="flex flex-col justify-between h-full">
            
            {/* Top: Links Sub-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
              {/* Links: Services */}
              <div>
                <h3 className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-6">Nos Offres</h3>
                <ul className="space-y-4">
                  <li><Link href="/services" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">Nos Services <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                  <li><Link href="/compare" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">Toutes les offres <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                  <li><Link href="/simulation" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">Comparateur <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                  <li><Link href="/souscription" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">Souscrire en ligne <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                  <li><a href="https://itoju.bj/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">Itoju Santé <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
                </ul>
              </div>

              {/* Links: Agence */}
              <div>
                <h3 className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-6">Le Cabinet</h3>
                <ul className="space-y-4">
                  <li><Link href="/a-propos" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">Qui sommes-nous <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                  <li><Link href="/education" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">Lexique &amp; Éducation <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                  <li><Link href="/actualites" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">Actualités <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                  <li><Link href="/carrieres" className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">Carrières <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                  <li><Link href="/#contact" className="text-sm text-gray-400 hover:text-white transition-colors duration-200">Contact</Link></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-6">Contact &amp; Accès</h3>
                <ul className="space-y-4">
                  <li className="text-sm text-gray-400 font-light leading-relaxed">
                      Cotonou, Bénin
                  </li>
                  <li className="text-sm text-white font-medium">+229 01 52 75 55 55</li>
                  <li className="text-sm text-white font-medium">contact@lbassur.bj</li>
                </ul>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <h3 className="text-[11px] text-gray-400 uppercase tracking-widest font-semibold mb-6">Espaces</h3>
                  <ul className="space-y-4">
                    <li>
                      <Link href={CONNEXION_CLIENT} className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">
                        Espace client <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                    {/* N'apparait qu'une fois l'espace partenaires reellement deploye. */}
                    {partenaires && (
                      <li>
                        <a href={partenaires} className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group">
                          Espace partenaires <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom: Brand Info */}
            <div>
              <Link href="/" className="block mb-6">
                 <Image
                    src="/images/logo.jpg"
                    alt="LBASSUR Logo"
                    width={40}
                    height={40}
                    className="h-10 w-auto rounded-sm brightness-90"
                 />
              </Link>
              <p className="text-gray-400 text-sm font-light leading-relaxed mb-6 max-w-md">
                Votre partenaire de confiance en courtage d'assurance au Bénin. Nous défendons vos intérêts avec indépendance et transparence.
              </p>
              <div className="flex gap-4">
                <a href="#" aria-label="LinkedIn LBASSUR" className="w-8 h-8 rounded-md bg-white/5 border border-white/10 flex items-center justify-center hover:border-white/30 hover:text-white text-gray-400 transition-all duration-300">
                  <Linkedin size={14} />
                </a>
                <a href="#" aria-label="Twitter LBASSUR" className="w-8 h-8 rounded-md bg-white/5 border border-white/10 flex items-center justify-center hover:border-white/30 hover:text-white text-gray-400 transition-all duration-300">
                  <Twitter size={14} />
                </a>
                <a href="#" aria-label="Facebook LBASSUR" className="w-8 h-8 rounded-md bg-white/5 border border-white/10 flex items-center justify-center hover:border-white/30 hover:text-white text-gray-400 transition-all duration-300">
                  <Facebook size={14} />
                </a>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: Map */}
          <div className="w-full h-[350px] lg:h-auto min-h-[350px] relative group border border-white/10">
              <iframe 
                  src="https://maps.google.com/maps?width=100%25&height=100%25&hl=fr&q=LBASSUR%20Assurance,%20Agblangandan,%20B%C3%A9nin&t=&z=15&ie=UTF8&iwloc=B&output=embed" 
                  title="Localisation de LBASSUR à Cotonou sur Google Maps"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy"
                  className="absolute inset-0 w-full h-full filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              ></iframe>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400 font-light">
            © {new Date().getFullYear()} LBASSUR SARL. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {/*
              Ces deux liens pointaient sur « # ». Les pages existaient, mais
              rien n'y menait : des mentions obligatoires qu'aucun visiteur ne
              pouvait atteindre, et deux pages que Google ne voyait liées
              depuis nulle part.
            */}
            <Link href="/mentions-legales" className="text-xs text-gray-400 hover:text-white transition-colors duration-200">Mentions Légales</Link>
            <Link href="/politique-confidentialite" className="text-xs text-gray-400 hover:text-white transition-colors duration-200">Politique de Confidentialité</Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
