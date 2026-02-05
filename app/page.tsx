'use client';

import React, { useState } from 'react';

export default function App() {
  const [pagina, setPagina] = useState('dashboard');
  const [menuAperto, setMenuAperto] = useState(false); // Nuovo: per il cellulare
  const [notifica, setNotifica] = useState(''); // Nuovo: per i messaggi di conferma

  // Funzione per simulare il salvataggio
  const salvaPratica = () => {
    setNotifica('✅ Pratica generata con successo! (Simulazione)');
    setPagina('dashboard');
    setTimeout(() => setNotifica(''), 3000); // Nasconde il messaggio dopo 3 sec
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 font-sans relative">
      {/* NOTIFICA A SCOMPARSA */}
      {notifica && (
        <div className="fixed top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
          {notifica}
        </div>
      )}

      {/* SIDEBAR (Funziona anche su Mobile ora) */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out
        ${menuAperto ? 'translate-x-0' : '-translate-x-full'} 
        md:relative md:translate-x-0
      `}
      >
        <div className="p-6 text-xl font-bold flex justify-between items-center border-b border-slate-800">
          <span className="flex items-center gap-2">🤝 ParityConnect</span>
          {/* Tasto X per chiudere su mobile */}
          <button
            onClick={() => setMenuAperto(false)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => {
              setPagina('dashboard');
              setMenuAperto(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
              pagina === 'dashboard'
                ? 'bg-blue-600 shadow-lg'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => {
              setPagina('aziende');
              setMenuAperto(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
              pagina === 'aziende'
                ? 'bg-blue-600 shadow-lg'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            🏢 Le mie Aziende
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-blue-600 flex items-center justify-center font-bold text-white">
              MR
            </div>
            <div>
              <p className="text-sm font-medium">Mario Rossi</p>
              <p className="text-xs text-slate-400">Agente Senior</p>
            </div>
          </div>
        </div>
      </aside>

      {/* AREA PRINCIPALE */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* HEADER */}
        <header className="bg-white border-b border-gray-200 p-4 md:p-6 flex justify-between items-center shadow-sm z-10">
          {/* Tasto Menu per Mobile */}
          <button
            onClick={() => setMenuAperto(true)}
            className="md:hidden text-2xl mr-4"
          >
            ☰
          </button>

          <div className="flex-1">
            <h1 className="text-xl md:text-2xl font-bold text-slate-800">
              {pagina === 'dashboard' ? 'Panoramica' : 'Gestione Aziende'}
            </h1>
            <p className="hidden md:block text-sm text-gray-500">
              Bentornato, ecco i tuoi risultati di oggi.
            </p>
          </div>

          <button
            onClick={() => setPagina('aziende')}
            className="bg-slate-900 text-white px-4 py-2 md:px-5 md:py-2.5 rounded-lg hover:bg-slate-800 transition-colors shadow-sm font-medium text-sm flex items-center gap-2"
          >
            <span>+</span>{' '}
            <span className="hidden md:inline">Nuova Pratica</span>
          </button>
        </header>

        {/* CONTENUTO SCORREVOLE */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50">
          {pagina === 'dashboard' && (
            <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
              {/* KPI CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-3">📈</div>
                  <div className="text-gray-500 text-sm font-medium uppercase tracking-wide">
                    Aziende Affiliate
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mt-1">
                    12
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-3">👥</div>
                  <div className="text-gray-500 text-sm font-medium uppercase tracking-wide">
                    Dipendenti Totali
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mt-1">
                    1,450
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-3">💰</div>
                  <div className="text-gray-500 text-sm font-medium uppercase tracking-wide">
                    Commissioni
                  </div>
                  <div className="text-3xl font-bold text-emerald-600 mt-1">
                    € 4.350
                  </div>
                </div>
              </div>

              {/* TABELLA */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                  <h3 className="font-bold text-lg text-slate-800">
                    Ultime Adesioni
                  </h3>
                  <button
                    onClick={() => setPagina('aziende')}
                    className="text-blue-600 text-sm font-medium hover:underline"
                  >
                    Vedi tutte
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-gray-500 font-medium">
                      <tr>
                        <th className="p-4 pl-6">Ragione Sociale</th>
                        <th className="p-4">Stato</th>
                        <th className="p-4 hidden md:table-cell">Data</th>
                        <th className="p-4">Azioni</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr className="hover:bg-gray-50 transition-colors group">
                        <td className="p-4 pl-6 font-medium text-slate-900">
                          Metalmeccanica Rossi Srl
                        </td>
                        <td className="p-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                            APPROVATA
                          </span>
                        </td>
                        <td className="p-4 hidden md:table-cell text-gray-500">
                          15 Ott 2023
                        </td>
                        <td className="p-4 text-blue-600 font-medium cursor-pointer hover:underline">
                          Vedi
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors group">
                        <td className="p-4 pl-6 font-medium text-slate-900">
                          Logistica Veloce SpA
                        </td>
                        <td className="p-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                            IN ATTESA
                          </span>
                        </td>
                        <td className="p-4 hidden md:table-cell text-gray-500">
                          02 Nov 2023
                        </td>
                        <td className="p-4 text-blue-600 font-medium cursor-pointer hover:underline">
                          Vedi
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {pagina === 'aziende' && (
            <div className="max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-xl border border-gray-200 shadow-lg mt-4 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                  📝
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Nuova Anagrafica
                  </h2>
                  <p className="text-sm text-gray-500">
                    Inserisci i dati per generare il contratto.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Ragione Sociale
                  </label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    placeholder="Es. Rossi Srl"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Partita IVA
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="11 cifre"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Dipendenti
                    </label>
                    <input
                      type="number"
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="pt-6 flex gap-3 flex-col md:flex-row">
                  <button
                    onClick={() => setPagina('dashboard')}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium text-gray-700 transition-colors order-2 md:order-1"
                  >
                    Annulla
                  </button>
                  <button
                    onClick={salvaPratica}
                    className="flex-1 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium shadow-md hover:shadow-lg transition-all transform active:scale-95 flex justify-center items-center gap-2 order-1 md:order-2"
                  >
                    🚀 Genera Documentazione
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
