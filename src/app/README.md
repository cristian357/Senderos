# Senderos – Código corregido (N02–N04)

Archivos listos para copiar en tu proyecto Angular 22.

## Estructura

```
src/app/
├── app.ts
├── app.html
├── app.css
├── modelos/
│   └── refugio.ts
├── datos/
│   └── refugios.ts
├── services/
│   └── mochila.ts
├── tarjeta-refugio/
│   ├── tarjeta-refugio.ts
│   ├── tarjeta-refugio.html
│   └── tarjeta-refugio.css
└── pie-paguina/
    ├── pie-paguina.ts
    ├── pie-paguina.html
    └── pie-paguina.css
```

## Cómo usarlo

1. Copia cada archivo en la ruta correspondiente de tu proyecto.
2. Ejecuta:
   ```bash
   ng serve
   ```
3. Abre http://localhost:4200

## Qué se corrigió

- Declaraciones duplicadas de `titulo` y `refugios`
- Import faltante de `inject` y de `Refugio`
- Decorador incorrecto `@Service()` → `@Injectable({ providedIn: 'root' })`
- Métodos del servicio alineados (`agregarItem` / `marcarListo`)
- Input obligatorio `[refugio]` pasado correctamente con `@for`
- Botón duplicado y typo eliminados
- Diseño de tarjetas modernizado con rejilla responsiva
