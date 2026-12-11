# Qishgi Foydalanuvchilar CRUD (React + Tailwind CSS)

JSONPlaceholder (`https://jsonplaceholder.typicode.com/users`) asosidagi modulli React CRUD ilovasi.
Maydonlar: `id`, `name`, `username`, `email`, `address`, `city`, `geo`.

## Papka strukturasi

```text
winter-users-crud/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── services/
    │   └── userService.js
    ├── hooks/
    │   └── useToasts.js
    └── components/
        ├── common/
        │   ├── SnowfallOverlay.jsx
        │   └── TopRightToasts.jsx
        ├── layout/
        │   └── Header.jsx
        └── users/
            ├── UserStats.jsx
            ├── UserTable.jsx
            ├── UserFormModal.jsx
            └── DeleteConfirmModal.jsx
```

## Ishga tushirish

```bash
npm install
npm run dev
```
