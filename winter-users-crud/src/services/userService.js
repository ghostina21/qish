const API_URL = 'https://jsonplaceholder.typicode.com/users';

export function normalizeUser(rawUser, fallbackId = '') {
  const addrObj =
    rawUser && typeof rawUser.address === 'object' && rawUser.address !== null
      ? rawUser.address
      : {};

  const geoObj =
    rawUser && typeof rawUser.geo === 'object' && rawUser.geo !== null
      ? rawUser.geo
      : addrObj && typeof addrObj.geo === 'object' && addrObj.geo !== null
      ? addrObj.geo
      : {};

  const addressText =
    typeof rawUser?.address === 'string'
      ? rawUser.address
      : [addrObj.street, addrObj.suite].filter(Boolean).join(', ');

  const cityText =
    typeof rawUser?.city === 'string' && rawUser.city.trim()
      ? rawUser.city.trim()
      : typeof addrObj?.city === 'string'
      ? addrObj.city.trim()
      : '';

  const geoText =
    typeof rawUser?.geo === 'string'
      ? rawUser.geo
      : geoObj.lat !== undefined || geoObj.lng !== undefined
      ? `${geoObj.lat ?? ''}, ${geoObj.lng ?? ''}`.replace(/^,\s*|,\s*$/g, '')
      : '';

  return {
    id: String(rawUser?.id ?? fallbackId),
    name: rawUser?.name ?? '',
    username: rawUser?.username ?? '',
    email: rawUser?.email ?? '',
    address: addressText,
    city: cityText,
    geo: geoText,
  };
}

export function buildApiPayload(formData) {
  const parts = String(formData.geo || '')
    .split(',')
    .map((s) => s.trim());

  const lat = parts[0] || '';
  const lng = parts[1] || '';

  return {
    name: formData.name.trim(),
    username: formData.username.trim(),
    email: formData.email.trim(),
    address: formData.address.trim(),
    city: formData.city.trim(),
    geo: formData.geo.trim(),
    _structured: {
      name: formData.name.trim(),
      username: formData.username.trim(),
      email: formData.email.trim(),
      address: {
        street: formData.address.trim(),
        city: formData.city.trim(),
        geo: { lat, lng },
      },
      city: formData.city.trim(),
      geo: { lat, lng },
    },
  };
}

export const userService = {
  async getAll() {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Foydalanuvchilarni yuklashda xatolik yuz berdi");
    }
    const data = await response.json();
    return Array.isArray(data) ? data.map((item, idx) => normalizeUser(item, idx + 1)) : [];
  },

  async create(formData) {
    const payload = buildApiPayload(formData);
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload._structured),
    });
    if (!response.ok) {
      throw new Error("Yangi foydalanuvchi qo'shishda xatolik yuz berdi");
    }
    const created = await response.json();
    const normalized = normalizeUser(created, Date.now());
    return {
      ...normalized,
      name: formData.name.trim(),
      username: formData.username.trim(),
      email: formData.email.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      geo: formData.geo.trim(),
    };
  },

  async update(id, formData) {
    const payload = buildApiPayload(formData);
    const numericId = Number(id);

    if (Number.isFinite(numericId) && numericId <= 10) {
      const response = await fetch(`${API_URL}/${numericId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload._structured),
      });
      if (!response.ok) {
        throw new Error("Ma'lumotni yangilashda xatolik yuz berdi");
      }
      await response.json();
    }

    return {
      id: String(id),
      name: formData.name.trim(),
      username: formData.username.trim(),
      email: formData.email.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      geo: formData.geo.trim(),
    };
  },

  async remove(id) {
    const numericId = Number(id);
    if (Number.isFinite(numericId) && numericId <= 10) {
      const response = await fetch(`${API_URL}/${numericId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error("Foydalanuvchini o'chirishda xatolik yuz berdi");
      }
    }
    return { id: String(id) };
  },
};
