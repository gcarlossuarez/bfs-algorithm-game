# 🚀 Guía de Deployment - BFS Game

## 📋 Pasos para Publicar el Proyecto

### 1️⃣ **Preparar el Repositorio en GitHub**

#### **Opción A: Crear repositorio desde GitHub Web**
1. Ve a [GitHub.com](https://github.com)
2. Haz clic en "New repository" (botón verde)
3. Nombra el repositorio: `bfs-game` o `bfs-algorithm-interactive`
4. Déjalo como **público** para que los estudiantes puedan acceder
5. **NO** inicialices con README (ya tenemos uno)
6. Haz clic en "Create repository"

#### **Opción B: Usar comandos Git**
```bash
# En la carpeta del proyecto
git init
git add .
git commit -m "Initial commit: BFS interactive game"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/bfs-game.git
git push -u origin main
```

### 2️⃣ **Deployment en Vercel (Recomendado)**

#### **¿Por qué Vercel?**
- ✅ **Gratis** para proyectos educativos
- ✅ **Muy rápido** (CDN global)
- ✅ **Fácil configuración**
- ✅ **HTTPS automático**
- ✅ **Actualizaciones automáticas** desde GitHub

#### **Pasos para Vercel:**

1. **Registrarse:**
   - Ve a [vercel.com](https://vercel.com)
   - Regístrate con tu cuenta de GitHub

2. **Conectar Repositorio:**
   - Haz clic en "New Project"
   - Importa tu repositorio `bfs-game`
   - Vercel detectará automáticamente que es un proyecto Vite

3. **Configuración:**
   - **Framework Preset:** Vite (automático)
   - **Build Command:** `npm run build` (automático)
   - **Output Directory:** `dist` (automático)
   - **Install Command:** `npm install` (automático)

4. **Deploy:**
   - Haz clic en "Deploy"
   - ¡Espera 1-2 minutos!
   - Obtendrás una URL como: `https://bfs-game-tuusuario.vercel.app`

### 3️⃣ **Alternativas de Deployment**

#### **GitHub Pages (Gratis)**
```bash
npm install --save-dev gh-pages
# Agregar a package.json:
# "homepage": "https://tuusuario.github.io/bfs-game",
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"
npm run deploy
```

#### **Netlify (Gratis)**
1. Ve a [netlify.com](https://netlify.com)
2. Conecta con GitHub
3. Selecciona tu repositorio
4. Deploy automático

#### **Surge.sh (Gratis)**
```bash
npm install -g surge
npm run build
cd dist
surge
# Sigue las instrucciones
```

### 4️⃣ **Verificar el Deployment**

#### **Lista de Verificación:**
- [ ] ✅ La página carga correctamente
- [ ] ✅ Los grafos se visualizan
- [ ] ✅ El modo estudio funciona
- [ ] ✅ El modo juego funciona
- [ ] ✅ Las puntuaciones se calculan
- [ ] ✅ Es responsive (móvil/tablet)

#### **Pruebas en Diferentes Dispositivos:**
- **Desktop:** Chrome, Firefox, Edge, Safari
- **Móvil:** Android Chrome, iOS Safari
- **Tablet:** iPad, Android tablets

### 5️⃣ **Compartir con Estudiantes**

#### **Información para Estudiantes:**

**📧 Email Template:**
```
Asunto: 🎮 Nueva Herramienta: BFS Algorithm Game

Hola estudiantes,

He preparado una aplicación interactiva para que practiquen el algoritmo BFS:

🔗 **Link:** https://tu-app.vercel.app

📚 **Qué pueden hacer:**
- Modo Estudio: Ver paso a paso el algoritmo BFS
- Modo Juego: Responder preguntas y obtener medallas
- Practicar las veces que quieran

🎯 **Objetivo:** Entender cómo funciona BFS de manera visual

¡Que disfruten aprendiendo!
```

#### **Instrucciones para Estudiantes:**
1. Abrir el link en cualquier navegador
2. Probar primero el "Modo Estudio"
3. Después intentar el "Modo Juego"
4. Intentar obtener la medalla de oro (90%+)

### 6️⃣ **Mantenimiento y Actualizaciones**

#### **Actualizaciones Automáticas:**
- Cada vez que hagas `git push` a GitHub
- Vercel automáticamente rebuild y deploy
- Los estudiantes ven los cambios inmediatamente

#### **Monitoreo:**
- Ver estadísticas en Vercel Dashboard
- Revisar errores si los hay
- Logs de deployment disponibles

### 7️⃣ **Optimizaciones Adicionales**

#### **Para Mejor Rendimiento:**
- El proyecto ya está optimizado con Vite
- Las imágenes se comprimen automáticamente
- El CSS se minifica
- JavaScript se bundlea eficientemente

#### **SEO y Metadatos:**
```html
<!-- Ya incluido en index.html -->
<title>BFS Game - Algoritmo Interactivo</title>
<meta name="description" content="Aprende BFS de manera interactiva">
```

---

## 🆘 **Troubleshooting**

### **Problema: "Build Failed"**
- Verifica que `npm run build` funcione localmente
- Revisa los logs en Vercel Dashboard
- Asegúrate que todas las dependencias estén en package.json

### **Problema: "Página en Blanco"**
- Revisa la consola del navegador (F12)
- Verifica que las rutas sean correctas
- Vercel.json debería manejar el routing

### **Problema: "No se ve en móvil"**
- El CSS ya es responsive
- Prueba forzar refresh (Ctrl+F5)
- Verifica que no haya bloqueadores de ads

---

## ✅ **¡Listo para Deployment!**

Tu proyecto está completamente preparado para ser desplegado. La configuración actual incluye:

- ✅ **README.md** completo y profesional
- ✅ **vercel.json** optimizado
- ✅ **Build exitoso** (636.57 kB)
- ✅ **Funcionalidad completa** verificada
- ✅ **Responsive design**
- ✅ **Documentación incluida**

**¿Quieres que te ayude con algún paso específico?** 🚀