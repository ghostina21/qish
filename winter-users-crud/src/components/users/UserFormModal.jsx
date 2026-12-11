import React, { useState, useEffect } from 'react';
import { X, UserPlus, PencilLine, Loader2 } from 'lucide-react';

const EMPTY_FORM = {
  name: '',
  username: '',
  email: '',
  address: '',
  city: '',
  geo: '',
};

export default function UserFormModal({
  isOpen,
  initialData,
  onClose,
  onSubmit,
  submitting,
}) {
  const [formData, setFormData] = useState(EMPTY_FORM);

  const isEditMode = Boolean(initialData);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        username: initialData.username || '',
        email: initialData.email || '',
        address: initialData.address || '',
        city: initialData.city || '',
        geo: initialData.geo || '',
      });
    } else {
      setFormData(EMPTY_FORM);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.username.trim() ||
      !formData.email.trim() ||
      !formData.address.trim() ||
      !formData.city.trim()
    ) {
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl border border-sky-300/25 bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-sky-950/70 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-sky-300/15 bg-sky-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300">
              {isEditMode ? (
                <PencilLine className="w-5 h-5" />
              ) : (
                <UserPlus className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {isEditMode
                  ? "Foydalanuvchini tahrirlash"
                  : "Yangi foydalanuvchi qo'shish"}
              </h3>
              <p className="text-xs text-slate-400">
                {isEditMode
                  ? `id: ${initialData.id} • Ma'lumotlarni yangilash`
                  : "name, username, email, address, city, geo"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-sky-200 mb-1.5">
                name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Leanne Graham"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-sky-300/20 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-sky-200 mb-1.5">
                username
              </label>
              <input
                type="text"
                name="username"
                required
                value={formData.username}
                onChange={handleChange}
                placeholder="Bret"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-sky-300/20 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-sky-200 mb-1.5">
              email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Sincere@april.biz"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-sky-300/20 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-sky-200 mb-1.5">
                address
              </label>
              <input
                type="text"
                name="address"
                required
                value={formData.address}
                onChange={handleChange}
                placeholder="Kulas Light, Apt. 556"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-sky-300/20 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-sky-200 mb-1.5">
                city
              </label>
              <input
                type="text"
                name="city"
                required
                value={formData.city}
                onChange={handleChange}
                placeholder="Gwenborough"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-sky-300/20 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-sky-200 mb-1.5">
              geo (lat, lng)
            </label>
            <input
              type="text"
              name="geo"
              value={formData.geo}
              onChange={handleChange}
              placeholder="-37.3159, 81.1496"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-sky-300/20 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm font-medium transition"
            >
              Bekor qilish
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-slate-950 font-semibold text-sm shadow-lg shadow-sky-500/25 transition disabled:opacity-60"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isEditMode ? 'Saqlash' : "Qo'shish"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
