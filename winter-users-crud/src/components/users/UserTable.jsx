import React from 'react';
import { Pencil, Trash2, Mail, MapPin, Compass, Home, AtSign } from 'lucide-react';

export default function UserTable({ users, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="rounded-3xl border border-sky-300/20 bg-slate-900/60 backdrop-blur-xl p-6 space-y-3">
        {[...Array(5)].map((_, idx) => (
          <div
            key={idx}
            className="h-14 rounded-2xl bg-sky-950/40 border border-sky-300/10 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-sky-300/20 bg-slate-900/65 backdrop-blur-xl shadow-2xl shadow-sky-950/40 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-sky-300/15 bg-sky-950/45 text-xs uppercase tracking-wider text-sky-300/85">
              <th className="py-4 px-4 font-semibold w-14">T/r</th>
              <th className="py-4 px-4 font-semibold">id</th>
              <th className="py-4 px-4 font-semibold">name</th>
              <th className="py-4 px-4 font-semibold">username</th>
              <th className="py-4 px-4 font-semibold">email</th>
              <th className="py-4 px-4 font-semibold">address</th>
              <th className="py-4 px-4 font-semibold">city</th>
              <th className="py-4 px-4 font-semibold">geo</th>
              <th className="py-4 px-4 font-semibold text-right">Amallar</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-sky-300/10 text-sm">
            {users.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-12 text-center text-slate-400">
                  Hech qanday foydalanuvchi topilmadi.
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr
                  key={`${user.id}-${index}`}
                  className="hover:bg-sky-400/5 transition-colors"
                >
                  <td className="py-4 px-4 font-mono text-sky-300 font-semibold">
                    {index + 1}
                  </td>

                  <td className="py-4 px-4 font-mono text-xs text-slate-300">
                    <span className="px-2 py-1 rounded-lg bg-slate-950/70 border border-sky-300/15">
                      {user.id}
                    </span>
                  </td>

                  <td className="py-4 px-4 font-medium text-white whitespace-nowrap">
                    {user.name}
                  </td>

                  <td className="py-4 px-4 text-sky-200 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/20">
                      <AtSign className="w-3 h-3 text-sky-400" />
                      {user.username}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-slate-200 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      {user.email}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-slate-300 min-w-[160px]">
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <Home className="w-3.5 h-3.5 text-sky-400/80 shrink-0" />
                      {user.address}
                    </span>
                  </td>

                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-950/80 border border-sky-400/20 text-sky-200 text-xs font-medium">
                      <MapPin className="w-3.5 h-3.5 text-sky-400" />
                      {user.city}
                    </span>
                  </td>

                  <td className="py-4 px-4 font-mono text-xs text-cyan-200 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      {user.geo || '-'}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(user)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-sky-300 text-xs font-medium transition"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Tahrirlash</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(user)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-300 text-xs font-medium transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>O'chirish</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
