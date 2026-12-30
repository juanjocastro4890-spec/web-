# TENSÁR Ingeniería y Estructuras S.A.S. — Sitio Web Corporativo

## Estructura del proyecto

```
tensar-web/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    └── images/
        ├── logo-horizontal.png   ← Logo para header y footer
        ├── logo-circular.png     ← Logo circular para sección Nosotros
        ├── logo-marca-agua.png   ← Versión gris/plateada para fondos
        ├── hero.jpg              ← Foto de fondo del hero (opcional)
        ├── proyectos/            ← Fotos de proyectos (proyecto-1.jpg, etc.)
        └── equipo/               ← Fotos del equipo (miembro-1.jpg, etc.)
```

## Cómo agregar los logos

Coloca los archivos PNG en `assets/images/` con exactamente estos nombres:
- `logo-horizontal.png`
- `logo-circular.png`
- `logo-marca-agua.png`

## Datos provisionales a reemplazar

Busca `<!-- PROVISIONAL -->` en el HTML para localizar todos los textos y datos
que requieren confirmación de la empresa (correo, teléfono, dirección, proyectos, equipo).

## Tecnologías

- HTML5 semántico
- CSS3 (variables, Grid, Flexbox, animaciones)
- JavaScript ES6+ vanilla (sin frameworks)
- Fuente: Montserrat (Google Fonts)
- Iconos: Font Awesome 6

## Paleta de colores

| Color  | Hex     | Uso                                      |
|--------|---------|------------------------------------------|
| Blanco | #FFFFFF | Fondos principales, secciones            |
| Negro  | #080808 | Header, footer, textos destacados        |
| Gris   | #777777 | Textos secundarios, elementos técnicos   |
| Rojo   | #F10808 | Botones, detalles gráficos, CTA          |
