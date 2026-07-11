# King Gaming

Ecommerce de periféricos y accesorios gaming — teclados, mouse, auriculares y más.

## Stack

| Categoría | Tecnología |
|-----------|-----------|
| Framework | React 19 |
| Build | Vite 8 |
| Estilos | Tailwind CSS 4 |
| Router | React Router 7 |
| Backend | Firebase (Firestore + Auth) |
| Formularios | react-hook-form + Zod |
| Íconos | Tabler Icons |
| Animaciones | Motion (Framer Motion) |
| Toasts | Sileo |

## Requisitos

- Node.js ≥ 18
- pnpm

## Instalación

```bash
pnpm install
```

Creá un archivo `.env` en la raíz con las credenciales de Firebase:

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

## Scripts

```bash
pnpm dev      # Servidor de desarrollo
pnpm build    # Build de producción
pnpm preview  # Previsualizar build
pnpm lint     # ESLint
```

## Estructura

```
src/
├── components/   # Componentes React
│   ├── cart/     # Carrito lateral
│   ├── cartView/ # Página de carrito
│   ├── checkout/ # Formulario de checkout
│   ├── item/     # Productos, detalle, skeletons
│   ├── navbar/   # Navegación desktop/mobile
│   ├── products/ # Filtros y facetas
│   ├── profile/  # Perfil de usuario
│   └── ui/       # Componentes genéricos (Button, Checkbox, Dropdown...)
├── contexts/     # Contextos (cart, user, auth)
├── data/         # Datos estáticos (categorías, filtros)
├── hooks/        # Hooks personalizados
├── layout/       # Layouts de página
├── pages/        # Páginas (rutas)
├── reducers/     # Reducers compartidos
├── schemas/      # Esquemas Zod
├── services/     # Firebase, auth helpers
└── utilities/    # Funciones de utilidad
```
