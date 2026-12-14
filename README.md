# Three Weeks — Itinerario Irlanda · Escocia · Inglaterra

Página web personal con el itinerario completo de viaje. Mapas de **OpenStreetMap**, dark mode, mobile-friendly.

## Stack

- **Next.js 14** (App Router)
- **Leaflet + OpenStreetMap** (sin API key)
- **CSS variables** para theming (light/dark)

---

## Cómo correrla localmente

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

---

## Cómo desplegar en Vercel

### Opción A: Desde GitHub (recomendada)

1. Crea un repo nuevo en GitHub.
2. Desde la carpeta del proyecto:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
   git push -u origin main
   ```
3. Entra a [vercel.com](https://vercel.com) → **Add New Project** → importa el repo.
4. Click en **Deploy**.
5. En ~1 minuto tendrás tu URL pública.

Cada `git push` futuro re-despliega automáticamente.

### Opción B: Vercel CLI

```bash
npm install -g vercel
vercel
```

---

## Cómo editar el contenido

Todo el itinerario está en **`app/data/trip.ts`**.

Para agregar un día nuevo:

```typescript
{
  number: 11,
  title: "Edimburgo highlights",
  narrative: "Castillo, Royal Mile, Arthur's Seat",
  sleep: "Edimburgo",
  locations: [
    {
      name: "Edinburgh Castle",
      lat: 55.9486,
      lng: -3.1999,
      time: "9:00 AM",
      duration: "2h",
      notes: "Reservar entrada online"
    }
  ]
}
```

**Para obtener coordenadas:** en Google Maps, click derecho sobre el lugar → primer número que aparece es la latitud y longitud separados por coma.

---

## Estructura

```
app/
  components/
    DayCard.tsx       Card expandible por día
    DayMap.tsx        Mapa del día con marcadores
    ThemeToggle.tsx   Toggle light/dark
    leafletMap.ts     Crea el mapa base de OpenStreetMap
  data/
    trip.ts           ← TODO EL CONTENIDO ESTÁ AQUÍ
  globals.css         Estilos
  layout.tsx
  page.tsx            Página principal
```

---

## Features

- ✓ Mapa interactivo (zoom, drag, pan)
- ✓ Marcadores numerados por día con popups
- ✓ Click en marcador → popup con info + botón "Abrir en Google Maps"
- ✓ Línea punteada conectando paradas en orden
- ✓ Dark mode con toggle persistente (localStorage)
- ✓ Estilo de mapa adaptado a dark/light mode
- ✓ Mobile-friendly con gestos táctiles
- ✓ Sticky header con navegación entre países
- ✓ Lazy load de mapas (solo cargan cuando se expande el día)
