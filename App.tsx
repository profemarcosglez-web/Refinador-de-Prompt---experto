import React, { useState, useCallback, useEffect } from 'react';
import { refinePrompt } from './services/geminiService';

// --- ICONS ---
const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
  </svg>
);

const CopyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
);

const BookmarkIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.5 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
    </svg>
);

const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
);

const ArrowUpOnSquareIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15M9 12l3 3m0 0 3-3m-3 3V2.25" />
    </svg>
);

const XCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const Loader: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

interface HistoryItem {
    id: string;
    original: string;
    refined: string;
}

const HISTORY_STORAGE_KEY = 'prompt-refiner-history';
const SESSION_STORAGE_KEY = 'prompt-refiner-session';

const App: React.FC = () => {
    const [originalPrompt, setOriginalPrompt] = useState<string>('');
    const [refinedPrompt, setRefinedPrompt] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isCopied, setIsCopied] = useState<boolean>(false);
    
    const [history, setHistory] = useState<HistoryItem[]>(() => {
        try {
            const savedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
            return savedHistory ? JSON.parse(savedHistory) : [];
        } catch (error) {
            console.error("Error al leer el historial de localStorage", error);
            return [];
        }
    });

    // Load session from localStorage on initial render
    useEffect(() => {
        try {
            const savedSession = localStorage.getItem(SESSION_STORAGE_KEY);
            if (savedSession) {
                const { original, refined } = JSON.parse(savedSession);
                setOriginalPrompt(original || '');
                setRefinedPrompt(refined || '');
            }
        } catch (error) {
            console.error("Error al cargar la sesión de localStorage", error);
            localStorage.removeItem(SESSION_STORAGE_KEY);
        }
    }, []);

    // Save session to localStorage whenever prompts change
    useEffect(() => {
        try {
            const sessionData = JSON.stringify({ original: originalPrompt, refined: refinedPrompt });
            localStorage.setItem(SESSION_STORAGE_KEY, sessionData);
        } catch (error) {
            console.error("Error al guardar la sesión en localStorage", error);
        }
    }, [originalPrompt, refinedPrompt]);


    useEffect(() => {
        try {
            localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
        } catch (error) {
            console.error("Error al guardar el historial en localStorage", error);
        }
    }, [history]);

    const handleRefinePrompt = useCallback(async () => {
        if (!originalPrompt.trim()) {
            setError("Por favor, introduce un prompt para refinar.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setRefinedPrompt('');

        try {
            const result = await refinePrompt(originalPrompt);
            setRefinedPrompt(result);
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : "Ocurrió un error inesperado.";
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, [originalPrompt]);

    const handleCopy = useCallback(() => {
        if (refinedPrompt) {
            navigator.clipboard.writeText(refinedPrompt);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }
    }, [refinedPrompt]);

    const handleSaveToHistory = useCallback(() => {
        if (originalPrompt && refinedPrompt) {
            const newItem: HistoryItem = {
                id: `item-${Date.now()}`,
                original: originalPrompt,
                refined: refinedPrompt,
            };
            if (!history.some(item => item.original === newItem.original && item.refined === newItem.refined)) {
                setHistory(prevHistory => [newItem, ...prevHistory]);
            }
        }
    }, [originalPrompt, refinedPrompt, history]);

    const handleClearHistory = useCallback(() => {
        if (window.confirm("¿Estás seguro de que quieres borrar todo el historial? Esta acción no se puede deshacer.")) {
            setHistory([]);
        }
    }, []);

    const handleClearFields = useCallback(() => {
        setOriginalPrompt('');
        setRefinedPrompt('');
        setError(null);
    }, []);

    const handleLoadFromHistory = useCallback((itemToLoad: HistoryItem) => {
        setOriginalPrompt(itemToLoad.original);
        setRefinedPrompt(itemToLoad.refined);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const handleDeleteItem = useCallback((idToDelete: string) => {
        setHistory(prevHistory => prevHistory.filter(item => item.id !== idToDelete));
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col items-center p-4 sm:p-8 transition-colors duration-300">
            <div className="w-full max-w-4xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">
                        Refinador de Prompt Experto
                    </h1>
                    <p className="text-lg text-gray-400">
                        Transforma tus ideas en instrucciones precisas para la IA con Gemini.
                    </p>
                </header>

                <main className="space-y-6">
                    <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700">
                        <label htmlFor="original-prompt" className="block text-sm font-semibold text-gray-400 mb-2">
                            Tu Prompt Original
                        </label>
                        <textarea
                            id="original-prompt"
                            value={originalPrompt}
                            onChange={(e) => setOriginalPrompt(e.target.value)}
                            placeholder="Ej: crea una imagen de un astronauta en un caballo"
                            className="w-full h-36 p-4 bg-gray-900/70 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 resize-none placeholder-gray-500"
                            disabled={isLoading}
                        />
                    </div>

                    <div className="flex justify-center items-center gap-4">
                        <button
                            onClick={handleClearFields}
                            disabled={isLoading || (!originalPrompt && !refinedPrompt)}
                            className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-700 text-white font-bold rounded-full shadow-lg hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-gray-600/50"
                        >
                            <XCircleIcon className="w-5 h-5" />
                            <span>Limpiar</span>
                        </button>
                        <button
                            onClick={handleRefinePrompt}
                            disabled={isLoading || !originalPrompt}
                            className="flex items-center justify-center gap-2 px-8 py-3 bg-purple-600 text-white font-bold rounded-full shadow-lg hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-400/50"
                        >
                            {isLoading ? (
                                <>
                                    <Loader className="w-5 h-5" />
                                    <span>Refinando...</span>
                                </>
                            ) : (
                                <>
                                    <SparklesIcon className="w-5 h-5" />
                                    <span>Refinar Prompt</span>
                                </>
                            )}
                        </button>
                    </div>

                    {error && (
                        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
                            {error}
                        </div>
                    )}
                    
                    {(refinedPrompt || isLoading) && (
                      <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700 relative animate-fade-in">
                          <div className="flex justify-between items-center mb-2">
                              <label htmlFor="refined-prompt" className="block text-sm font-semibold text-gray-400">
                                  Prompt Refinado por Gemini
                              </label>
                              <div className="flex items-center gap-2">
                                  <button
                                      onClick={handleSaveToHistory}
                                      disabled={!refinedPrompt}
                                      className="flex items-center gap-1.5 text-sm px-3 py-1.5 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 rounded-md transition-colors duration-200"
                                      aria-label="Guardar en historial"
                                  >
                                      <BookmarkIcon className="w-4 h-4"/>
                                      <span>Guardar</span>
                                  </button>
                                  <div className="relative">
                                      <button
                                          onClick={handleCopy}
                                          disabled={!refinedPrompt}
                                          className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md transition-all duration-300 disabled:opacity-50 ${
                                              isCopied 
                                              ? 'bg-green-600 text-white' 
                                              : 'bg-gray-700 hover:bg-gray-600'
                                          }`}
                                          aria-label="Copiar prompt"
                                      >
                                          {isCopied ? <CheckIcon className="w-4 h-4"/> : <CopyIcon className="w-4 h-4"/>}
                                          <span>Copiar</span>
                                      </button>
                                      <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 border border-gray-600 text-white text-xs rounded-md shadow-lg transition-all duration-300 ease-in-out ${
                                          isCopied 
                                          ? 'opacity-100 visible translate-y-0' 
                                          : 'opacity-0 invisible -translate-y-2'
                                      }`}
                                      aria-live="polite"
                                      >
                                          ¡Copiado!
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <div className="w-full h-48 p-4 bg-gray-900/70 border border-gray-600 rounded-lg overflow-y-auto whitespace-pre-wrap font-mono text-sm">
                            {isLoading && !refinedPrompt && (
                                <div className="flex items-center justify-center h-full text-gray-500">
                                    <Loader className="w-8 h-8"/>
                                </div>
                            )}
                            {refinedPrompt}
                          </div>
                      </div>
                    )}
                </main>

                {history.length > 0 && (
                    <section className="mt-12 animate-fade-in">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-gray-300">Historial</h2>
                            <button 
                                onClick={handleClearHistory}
                                className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors"
                            >
                                <TrashIcon className="w-4 h-4" />
                                <span>Borrar Historial</span>
                            </button>
                        </div>
                        <div className="space-y-4">
                            {history.map((item) => (
                                <div key={item.id} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                    <div className="flex-1 overflow-hidden">
                                        <p className="text-xs text-gray-400 font-semibold">ORIGINAL</p>
                                        <p className="text-sm truncate text-gray-300 mb-2">{item.original}</p>
                                        <p className="text-xs text-purple-400 font-semibold">REFINADO</p>
                                        <p className="text-sm truncate text-gray-200">{item.refined}</p>
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <button
                                            onClick={() => handleLoadFromHistory(item)}
                                            className="flex items-center gap-1.5 text-sm px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors"
                                            aria-label="Cargar este prompt"
                                        >
                                            <ArrowUpOnSquareIcon className="w-4 h-4" />
                                            <span>Cargar</span>
                                        </button>
                                        <button
                                            onClick={() => handleDeleteItem(item.id)}
                                            className="flex items-center justify-center p-2 bg-red-900/50 hover:bg-red-800/70 rounded-md transition-colors text-red-400"
                                            aria-label="Eliminar este item del historial"
                                        >
                                            <TrashIcon className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <footer className="text-center mt-12 text-gray-500 text-sm">
                    <p>Potenciado por Google Gemini</p>
                </footer>
            </div>
        </div>
    );
};

export default App;
