# 🛍️ Orange Store – Nuxt.js Mini Dashboard

**Orange Store** is a minimal e-commerce dashboard built with **Nuxt 4, TypeScript, TailwindCSS and Pinia**.  
It showcases product listings, search, category filtering, and product details — optimized for performance, SEO, and tested with **Vitest** (unit).

---

## 🚀 Tech Stack

- ⚙️ **Nuxt 4** – SSR, routing, and meta management
- 💪 **TypeScript** – strong typing for maintainable code
- 🧭 **Pinia** – lightweight and modern state management
- 🎨 **Tailwind CSS** – utility-first styling
- 🧱 **@nuxt/ui** – Nuxt’s official UI components
- 🧪 **Vitest** – unit testing framework
- 🌐 **FakeStore API** – used as product data source

---

## 📦 Project Setup

```bash
# 1️⃣ Clone the repository
git clone https://github.com/zaidanammar/nuxtjs-mini-dashboard-clean.git
cd nuxtjs-mini-dashboard-clean

# 2️⃣ Install dependencies
pnpm install

# 3️⃣ Add environment variable
echo "NUXT_PUBLIC_API_BASE_URL=https://fakestoreapi.com" > .env

# 4️⃣ Run the development server
pnpm dev

# 5️⃣ Build & preview production
pnpm build && pnpm start

# 6️⃣ Run tests
pnpm test
```

## 🗂 Folder Structure

```
app/
┣ components/
┃ ┗ shared/
┣ pages/
┃ ┣ home/
┃ ┣ category/[slug].vue
┃ ┗ product/[id].vue
┣ services/
┃ ┗ product-services/
┣ stores/
┃ ┗ filters.ts
┗ __tests__/
  ┣ unit/
  ┗ e2e/
```

🧩 The project uses a feature-based structure, organizing files by feature (Home, Category, Product) rather than by type, making the codebase more scalable and easier to maintain.

## ✨ Features

- 🔍 Instant search with debounce
- 🏷️ Category-based product filtering
- 💾 SSR-ready data fetching
- 🧭 SEO meta tags with `useHead`
- ⚡ Lazy-loaded images
- 💡 Centralized state via Pinia
- 🧱 Fully responsive design
- 🧪 Unit & E2E testing included

## 👨‍💻 Author

**Mu'ammar Zaidan (Jay)**  
Frontend Software Engineer  
📍 Indonesia  
🌐 [LinkedIn](https://www.linkedin.com/in/muammar-zaidan/)  
📧 zaidanammar23@gmail.com

## 🏁 Deployment

Deployed on **Vercel**:  
👉 [https://nuxtjs-mini-dashboard-clean.vercel.app](https://nuxtjs-mini-dashboard-clean.vercel.app)

## 🧾 License

MIT License © 2025 [@zaidanammar](https://github.com/zaidanammar)
