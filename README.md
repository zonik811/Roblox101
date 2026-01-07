# 🎮 Curso Roblox: De la Idea al Juego Publicado

[![Roblox](https://img.shields.io/badge/Platform-Roblox-FF0000?style=for-the-badge)](https://www.roblox.com/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

> Una plataforma web interactiva completa para aprender desarrollo de videojuegos en Roblox en 21 días, desde el diseño conceptual hasta la publicación.

## ✨ Características

### 📚 **Curso Estructurado de 21 Días**
- **Fase 1**: Fundamentos Teóricos (Días 1-3)
- **Fase 2**: Introducción a Roblox Studio (Días 4-7)
- **Fase 3**: Programación con Lua (Días 8-12)
- **Fase 4**: Mecánicas de Juego (Días 13-17)
- **Fase 5**: Pulido y Publicación (Días 18-21)

### 🛠️ **Herramientas Interactivas**
- **Editor GDD**: Crea y edita tu Game Design Document con auto-guardado
- **Generador de Conceptos**: Genera ideas de juegos con plantillas interactivas
- **Analizador de Juegos**: Analiza y compara juegos de Roblox

### 📊 **Sistema de Progreso**
- Seguimiento automático de días completados
- Progreso visual por fase
- Sistema de logros y badges
- Guardado local con localStorage (no requiere backend)

### 🎨 **Diseño Moderno**
- Tema oscuro/claro
- Diseño responsive (móvil, tablet, desktop)
- Animaciones suaves y transiciones
- Paleta de colores inspirada en Roblox

## 🚀 Inicio Rápido

### Opción 1: Abrir directamente en el navegador
```bash
1. Descarga o clona el repositorio
2. Abre index.html en tu navegador
3. ¡Comienza a aprender!
```

### Opción 2: Servidor local (recomendado)
```bash
# Python 3
python -m http.server 8000

# Luego abre http://localhost:8000 en tu navegador
```

## 📂 Estructura del Proyecto

```
CursoRoblox/
├── index.html              # Landing page principal
├── dashboard.html          # Dashboard de progreso
├── css/
│   ├── main.css           # Sistema de diseño y variables
│   ├── components.css     # Componentes reutilizables
│   └── pages.css          # Estilos de páginas específicas
├── js/
│   └── main.js            # Funcionalidad core (progreso, storage, etc.)
├── dias/
│   ├── dia-01.html        # Fundamentos de Videojuegos
│   ├── dia-02.html        # De la Idea al Concepto
│   ├── dia-03.html        # Game Design Document
│   └── ...                # Días 4-21 (estructura lista)
├── herramientas/
│   ├── gdd-editor.html       # Editor de GDD
│   ├── concept-creator.html  # Generador de Conceptos
│   └── game-analyzer.html    # Analizador de Juegos
└── README.md
```

## 🎯 ¿Para quién es este curso?

- **Principiantes** que nunca han programado
- **Aspirantes a Game Developers** que quieren aprender diseño de juegos
- **Educadores** que buscan material estructurado para enseñar Roblox
- **Creadores de Roblox** que quieren formalizar su proceso

## 💡 Características Técnicas

### Sin Backend Necesario
- Todo funciona 100% en el cliente
- Datos guardados en localStorage
- Exportación e importación de progreso
- Sin necesidad de servidor o base de datos

### Tecnologías Utilizadas
- HTML5
- CSS3 (Variables CSS, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- LocalStorage API

### Compatibilidad
- ✅ Chrome/Edge (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## 📖 Uso

### 1. Navega al Dashboard
Desde el landing page, haz clic en "Comenzar Curso" para acceder a tu dashboard personal.

### 2. Completa los Días en Orden
Cada día incluye:
- Objetivos de aprendizaje claros
- Contenido teórico
- Ejercicios prácticos
- Recursos adicionales

### 3. Usa las Herramientas Interactivas
- **Día 1**: Usa el Analizador de Juegos
- **Día 2**: Usa el Generador de Conceptos (crea al menos 3)
- **Día 3**: Usa el Editor GDD (completa todas las secciones)

### 4. Marca Días como Completados
Al finalizar cada día, marca el checkbox de completitud para desbloquear badges.

## 🏆 Sistema de Logros

| Badge | Nombre | Condición |
|-------|--------|-----------|
| 🎯 | Primer Paso | Completa tu primer día |
| ✏️ | Diseñador | Completa la Fase 1 |
| 🏗️ | Constructor | Completa la Fase 2 |
| 💻 | programador | Completa la Fase 3 |
| 🎨 | Creativo | Completa la Fase 4 |
| 🚀 | Publicador | Completa la Fase 5 |
| 🏆 | Game Developer | Completa los 21 días |

## 🔧 Funcionalidades Avanzadas

### Exportar/Importar Progreso
```javascript
// Exportar todos los datos
StorageManager.exportData(); // Descarga un JSON

// Importar datos (usa el botón en Configuración)
```

### Borrar Datos
⚠️ **Cuidado**: Esto borrará TODO tu progreso.
```javascript
StorageManager.clearAll();
```

## 🎨 Personalización

### Cambiar Tema
El tema oscuro/claro se puede cambiar desde:
- El botón 🌙 en el header
- Configuración en el dashboard

### Modificar Colores
Edita las variables CSS en `css/main.css`:
```css
:root {
  --primary: #E63946;     /* Color principal */
  --secondary: #457B9D;   /* Color secundario */
  --accent: #F1FA8C;      /* Color de acento */
  /* ... */
}
```

## 📝 Contribuir

¿Encontraste un bug o quieres agregar contenido?

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más información.

## 🙏 Agradecimientos

- Iconos: Emojis nativos
- Fuentes: [Google Fonts](https://fonts.google.com/) (Inter, Space Grotesk, Fira Code)
- Inspiración: La comunidad de desarrolladores de Roblox

## 📞 Contacto

¿Preguntas? ¿Sugerencias?

- Abre un [Issue](https://github.com/tuusuario/curso-roblox/issues)
- Contribuye al proyecto

---

<div align="center">
  <strong>🎮 Hecho con 💙 para futuros Game Developers</strong>
  <br>
  <em>© 2026 Curso Roblox Game Development</em>
</div>

## 🗺️ Roadmap Futuro

- [ ] Contenido completo para Días 4-21
- [ ] Videos tutoriales embebidos
- [ ] Ejemplos de código Lua comentados
- [ ] Sistema de autenticación opcional
- [ ] Modo multijugador / comunidad
- [ ] Certificado de completado generado
- [ ] Versión en inglés

## ⚡ Consejos para Estudiantes

1. **No te saltes días**: El curso está diseñado para ser progresivo
2. **Completa los ejercicios**: La práctica es crucial
3. **Guarda tu progreso**: Usa las herramientas de exportación
4. **Experimenta**: No tengas miedo de probar cosas nuevas en Roblox Studio
5. **Comparte tu juego**: Al terminar, publica tu creación en Roblox

---

**¡Comienza tu viaje como Game Developer hoy! 🚀**
