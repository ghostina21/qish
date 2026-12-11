import React from 'react';
import { Users, MapPin, Compass, MailCheck } from 'lucide-react';

export default function UserStats({ users, filteredCount }) {
  const uniqueCities = new Set(users.map((u) => u.city).filter(Boolean)).size;
  const geoCount = users.filter((u) => Boolean(u.geo)).length;

  const cards = [
    {
      label: "Jami foydalanuvchilar",
      value: users.length,
      icon: Users,
      accent: 'text-sky-300 bg-sky-500/15 border-sky-400/25',
    },
    {
      label: "Ko'rsatilayotgan natija",
      value: filteredCount,
      icon: MailCheck,
      accent: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/25',
    },
    {
      label: "Shaharlar (city)",
      value: uniqueCities,
      icon: MapPin,
      accent: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/25',
    },
    {
      label: "Geo koordinatalar",
      value: geoCount,
      icon: Compass,
      accent: 'text-teal-300 bg-teal-500/15 border-teal-400/25',
    },
  ];

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-2xl border border-sky-300/15 bg-slate-900/55 backdrop-blur-xl p-4 flex items-center justify-between shadow-lg shadow-sky-950/30"
          >
            <div>
              <p className="text-xs text-slate-400">{card.label}</p>
              <p className="text-2xl font-bold text-white mt-1">{card.value}</p>
            </div>
            <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${card.accent}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </section>
  );
}
