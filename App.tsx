import React, { useState, useCallback } from 'react';
import { getSpanishExplanation } from './services/geminiService';
import type { TranslationResponse } from './types';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';
import ResultCard from './components/ResultCard';
import { TranslateIcon, ClipboardIcon, CheckIcon, TrashIcon } from './components/Icons';

const initialText = `A detailed, step-by-step guide in Spanish on how to resolve the "Daemon compilation failed" error caused by the PUB_CACHE being on a different drive than the project. This involves moving the PUB_CACHE to the project's drive, setting the PUB_CACHE environment variable, deleting the old cache, and then re-running flutter pub get and rebuilding the app.`;

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>(initialText);
  const [result, setResult] = useState<TranslationResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleSubmit = useCallback(async () => {
    if (!inputText.trim()) {
      setError("Please enter some text to translate.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);
    setIsCopied(false);

    try {
      const response = await getSpanishExplanation(inputText);
      setResult(response);
    } catch (err) {
      console.error(err);
      setError("Failed to get translation. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  }, [inputText]);

  const handleCopy = useCallback(() => {
    if (!result) return;

    const textToCopy = `Traducción al Español:\n\n${result.translation}\n\n---\n\nExplicación Paso a Paso:\n\n${result.explanation}`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setIsCopied(true);
      setTimeout(() => {
        setIsCopied(false);
      }, 2500);
    }).catch(err => {
      console.error("Failed to copy text:", err);
    });
  }, [result]);

  const handleClear = useCallback(() => {
    setInputText(initialText);
    setResult(null);
    setError(null);
    setIsLoading(false);
    setIsCopied(false);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />

        <main>
          <div className="bg-slate-800/50 p-6 rounded-xl shadow-2xl border border-slate-700">
            <h2 className="text-lg font-semibold text-cyan-300 mb-3">
              Texto en Inglés para Traducir y Explicar
            </h2>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter the English text here..."
              className="w-full h-48 p-4 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-200 text-slate-200 resize-y"
              disabled={isLoading}
              aria-label="English text to translate and explain"
            />
            <div className="mt-4 flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-4">
               <button
                onClick={handleClear}
                disabled={isLoading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-rose-900/70 text-white font-bold rounded-lg shadow-lg hover:bg-rose-800/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-rose-500 transition-all duration-300 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transform hover:scale-105"
                aria-label="Clear input and results"
              >
                <TrashIcon />
                Limpiar
              </button>
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-cyan-600 text-white font-bold rounded-lg shadow-lg hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed transform hover:scale-105"
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner />
                    Procesando...
                  </>
                ) : (
                  <>
                    <TranslateIcon />
                    Traducir y Explicar
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {result && (
            <div className="mt-8">
              <div className="space-y-8">
                {result.translation && (
                  <ResultCard title="Traducción al Español">
                    <p className="text-slate-300 leading-relaxed">{result.translation}</p>
                  </ResultCard>
                )}
                {result.explanation && (
                  <ResultCard title="Explicación Paso a Paso">
                    <div className="prose prose-invert prose-p:text-slate-300 prose-li:text-slate-300 prose-strong:text-cyan-300 prose-headings:text-cyan-400" dangerouslySetInnerHTML={{ __html: result.explanation.replace(/\n/g, '<br />') }} />
                  </ResultCard>
                )}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <button
                  onClick={handleCopy}
                  aria-label="Copy results to clipboard"
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-all duration-300 transform hover:scale-105 ${
                    isCopied
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <CheckIcon />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <ClipboardIcon />
                      Copiar Todo
                    </>
                  )}
                </button>
                 <button
                  onClick={handleClear}
                  aria-label="Clear input and results"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-rose-900/70 text-white font-bold rounded-lg shadow-lg hover:bg-rose-800/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-rose-500 transition-all duration-300 transform hover:scale-105"
                >
                  <TrashIcon />
                  Limpiar
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;