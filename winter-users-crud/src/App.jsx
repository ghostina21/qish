import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { userService } from './services/userService';
import { useToasts } from './hooks/useToasts';
import SnowfallOverlay from './components/common/SnowfallOverlay';
import TopRightToasts from './components/common/TopRightToasts';
import Header from './components/layout/Header';
import UserStats from './components/users/UserStats';
import UserTable from './components/users/UserTable';
import UserFormModal from './components/users/UserFormModal';
import DeleteConfirmModal from './components/users/DeleteConfirmModal';

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [snowEnabled, setSnowEnabled] = useState(true);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [deletingUser, setDeletingUser] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { toasts, addToast, removeToast } = useToasts(3500);

  const fetchUsers = useCallback(
    async (silent = false) => {
      try {
        if (!silent) setLoading(true);
        else setIsRefreshing(true);

        const data = await userService.getAll();
        setUsers(data);
      } catch (err) {
        addToast({
          type: 'error',
          title: 'Xatolik',
          message: err.message,
        });
      } finally {
        setLoading(false);
        setIsRefreshing(false);
      }
    },
    [addToast]
  );

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const cities = useMemo(() => {
    const list = users.map((u) => u.city).filter(Boolean);
    return Array.from(new Set(list)).sort();
  }, [users]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter((u) => {
      const matchesCity = !selectedCity || u.city === selectedCity;
      const matchesQuery =
        !q ||
        String(u.id || '').toLowerCase().includes(q) ||
        (u.name || '').toLowerCase().includes(q) ||
        (u.username || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.address || '').toLowerCase().includes(q) ||
        (u.city || '').toLowerCase().includes(q) ||
        (u.geo || '').toLowerCase().includes(q);
      return matchesCity && matchesQuery;
    });
  }, [users, searchQuery, selectedCity]);

  const handleOpenCreate = () => {
    setEditingUser(null);
    setFormModalOpen(true);
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setFormModalOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      setSubmitting(true);

      if (editingUser) {
        const updated = await userService.update(editingUser.id, formData);
        setUsers((prev) =>
          prev.map((item) => (item.id === editingUser.id ? updated : item))
        );
        addToast({
          type: 'update',
          title: 'Yangilandi',
          message: `"${updated.name}" ma'lumotlari muvaffaqiyatli yangilandi.`,
        });
      } else {
        const created = await userService.create(formData);
        setUsers((prev) => [...prev, created]);
        addToast({
          type: 'create',
          title: "Qo'shildi",
          message: `"${created.name}" ro'yxatga muvaffaqiyatli qo'shildi.`,
        });
      }

      setFormModalOpen(false);
      setEditingUser(null);
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Amal bajarilmadi',
        message: err.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingUser) return;

    try {
      setDeleting(true);
      await userService.remove(deletingUser.id);
      setUsers((prev) => prev.filter((item) => item.id !== deletingUser.id));

      addToast({
        type: 'delete',
        title: "O'chirildi",
        message: `"${deletingUser.name}" ro'yxatdan o'chirildi.`,
      });
      setDeletingUser(null);
    } catch (err) {
      addToast({
        type: 'error',
        title: "O'chirishda xatolik",
        message: err.message,
      });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#07192e] to-slate-950 text-slate-100 relative overflow-x-hidden">
      <SnowfallOverlay active={snowEnabled} />
      <TopRightToasts toasts={toasts} onRemove={removeToast} />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <Header
          totalCount={users.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCity={selectedCity}
          cities={cities}
          onCityChange={setSelectedCity}
          snowEnabled={snowEnabled}
          onToggleSnow={() => setSnowEnabled((prev) => !prev)}
          onRefresh={() => fetchUsers(true)}
          onOpenCreate={handleOpenCreate}
          isRefreshing={isRefreshing}
        />

        <UserStats users={users} filteredCount={filteredUsers.length} />

        <UserTable
          users={filteredUsers}
          loading={loading}
          onEdit={handleOpenEdit}
          onDelete={(user) => setDeletingUser(user)}
        />
      </main>

      <UserFormModal
        isOpen={formModalOpen}
        initialData={editingUser}
        onClose={() => {
          setFormModalOpen(false);
          setEditingUser(null);
        }}
        onSubmit={handleFormSubmit}
        submitting={submitting}
      />

      <DeleteConfirmModal
        user={deletingUser}
        onClose={() => setDeletingUser(null)}
        onConfirm={handleConfirmDelete}
        deleting={deleting}
      />
    </div>
  );
}
