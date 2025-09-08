
import React from 'react';
import { SpainFlagIcon, UKFlagIcon, ArrowIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="text-center my-8 sm:my-12">
        <div className="flex justify-center items-center gap-4 mb-4">
            <UKFlagIcon />
            <ArrowIcon />
            <SpainFlagIcon />
        </div>
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">
        Traductor Técnico
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
        Traduce instrucciones técnicas del inglés al español y obtén una guía paso a paso, todo gracias a la IA de Gemini.
      </p>
    </header>
  );
};

export default Header;
