# 🌍 angular-countries-explorer

A basic Angular application that lets users explore detailed information about countries around the world, powered by the free [REST Countries API](https://restcountries.com).

---

## ✨ Features

- 🔍 Search countries by name
- 🌎 Browse all countries with flags, population, and region
- 📄 View detailed info: capital, currency, languages, borders, and more
- 🗂️ Filter countries by region


---

## 📦 Installation

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x
- Angular CLI >= 17.x

### Steps

```bash
# Clone the repository
git clone https://github.com/gpelipas/angular-countries-explorer.git

# Navigate to the project directory
cd angular-countries-explorer

# Install dependencies
npm install

# Run the development server
ng serve
```

Then open your browser and navigate to `http://localhost:4200`.

---

## 🌐 API Reference

This project uses the free [REST Countries API](https://restcountries.com) — no authentication or API key required.

| Endpoint | Description |
|---|---|
| `GET /all` | Fetch all countries |
| `GET /name/{name}` | Search country by name |
| `GET /region/{region}` | Filter countries by region |
| `GET /alpha/{code}` | Get country by code |

Example:
```
https://restcountries.com/v3.1/all
```

---

> Built with ❤️ using Angular and REST Countries API
