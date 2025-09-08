import React from 'react';

interface ResultCardProps {
  title: string;
  children: React.ReactNode;
}

const ResultCard: React.FC<ResultCardProps> = ({ title, children }) => {
  return (
    <section className="bg-slate-800/50 p-6 rounded-xl shadow-2xl border border-slate-700">
      <h3 className="text-xl font-bold mb-4 text-cyan-300 border-b-2 border-slate-700 pb-3">
        {title}
      </h3>
      <div className="text-slate-200 leading-relaxed">
        {children}
      </div>
    </section>
  );
};

export default ResultCard;