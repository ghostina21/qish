import React from 'react';
import { Snowflake, CloudSnow, Plus, Search, RefreshCw, MapPin } from 'lucide-react';

export default function Header({
  totalCount,
  searchQuery,
  onSearchChange,
  selectedCity,
  cities,
  onCityChange,
  snowEnabled,
  onToggleSnow,
  onRefresh,
  onOpenCreate,
  isRefreshing,
}) {
  return (
    <header className="rounded-3xl border border-sky-300/20 bg-slate-900/65 backdrop-blur-xl p-6 shadow-2xl shadow-sky-950/40">
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400/30 to-cyan-500/20 border border-sky-300/30 flex items-center justify-center text-sky-300 shadow-inner">
            <Snowflake className={`w-6 h-6 ${snowEnabled ? 'animate-spin' : ''}`} style={{ animationDuration: '9s' }} />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-sky-100 to-cyan-300 bg-clip-text text-transparent">
                Foydalanuvchilar CRUD
              </h1>
              <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
                {totalCount} ta
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              id • name • username • email • address • city • geo
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:flex-initial min-w-[200px]">
            <Search className="w-4 h-4 text-sky-300/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Ism, username, email..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/75 border border-sky-300/20 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 transition"
            />
          </div>

          <div className="relative min-w-[165px]">
            <MapPin className="w-4 h-4 text-cyan-300/75 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950/75 border border-sky-300/20 text-sm text-slate-100 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 transition"
            >
              <option value="">Barcha shaharlar</option>
              {cities.map((city) => (
                <option key={city} value={city} className="bg-slate-900">
                  {city}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onToggleSnow}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition ${
              snowEnabled
                ? 'bg-sky-500/20 border-sky-400/40 text-sky-200 hover:bg-sky-500/30 shadow-md shadow-sky-500/10'
                : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
          >
            {snowEnabled ? (
              <>
                <Snowflake className="w-4 h-4 text-sky-300" />
                <span>Qor yog'ayapti</span>
              </>
            ) : (
              <>
                <CloudSnow className="w-4 h-4 text-slate-400" />
                <span>Qor yog'mayapti</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="p-2.5 rounded-xl bg-slate-800/80 border border-sky-300/20 text-sky-300 hover:bg-sky-500/20 transition disabled:opacity-50"
            title="Yangilash"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>

          <button
            type="button"
            onClick={onOpenCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-slate-950 font-semibold text-sm shadow-lg shadow-sky-500/25 transition active:scale-[0.98]"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Yangi qo'shish</span>
          </button>
        </div>
      </div>
    </header>
  );
}
