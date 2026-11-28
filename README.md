# VUELTA

Inteligencia logística y optimización de rutas. VUELTA conecta el viaje del transportista con la carga de la empresa para que el camión no vuelva vacío.

**Repositorio:** https://github.com/KAyerdi/vuelta

## La landing

Una sola página, en este orden:

1. **Hero.** El camión a pantalla completa. Al salir del scroll, la frase “Nacimos para resolver el siguiente problema”, tres fotos y, debajo de la tercera, la palabra VUELTA con “App que conecta empresas que necesitan transportar mercadería con camioneros disponibles.”
2. **Matcheamos el camión con la empresa.** En el menú figura como “El problema” (`#products`). Dos fotos, el playón y la oficina, y el dato de los viajes vacíos.
3. **Cómo opera.** Primero el camionero, en el teléfono, y después la empresa, en escritorio (`#opera`).
4. **El motor de matching.** En el menú, “Tecnología” (`#technology`). Cuatro criterios:
   - Geográfica: desvío y si la carga acerca al destino.
   - Temporal: si llega a tiempo a cargar y a entregar.
   - Técnica y capacidad: tipo de camión, habilitaciones, compatibilidad con la carga anterior, peso y volumen. Es filtro excluyente.
   - Económica: flete menos combustible, peajes y kilómetros extra. Solo sobrevive lo rentable.
   - Después, el modelo de negocio: B2B con empresas como clientes, suscripción con acceso a matching, búsqueda de transporte, optimización y analítica logística, y el cliente que paga.
5. **Estas empresas confían en nosotros.** DeepAgro, Agrosintex, Teramot, Bolsa de Comercio de Rosario y Fecundis.
6. **Galería** (`#gallery`).
7. **Cierre.** Comisión por operación, suscripción B2B, kilómetros vacíos e ingresos nuevos, y el texto de impacto.

El tema pasa a oscuro al llegar al motor de matching.

## Stack

- Next.js 16 y React 19
- Tailwind CSS 4
- TypeScript

## Requisitos

- Node.js 22 o superior
- pnpm

## Desarrollo local

```bash
pnpm install
pnpm dev
```

La app queda disponible en http://localhost:3000.

## Scripts

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de producción |
| `pnpm start` | Sirve el build |
| `pnpm lint` | Ejecuta ESLint |
