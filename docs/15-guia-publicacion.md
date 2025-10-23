# 🚀 Guía de Publicación - BFS Game

## 🎯 **Opciones para Publicar tu Proyecto**

### **1. 🌟 Vercel (RECOMENDADO)**
- ✅ **Gratis** para proyectos open source
- ✅ **Fácil de usar** - conecta con GitHub
- ✅ **Dominio automático** (ej: bfs-game.vercel.app)
- ✅ **Actualización automática** cuando haces cambios

### **2. 🌐 Netlify**
- ✅ **Gratis** para proyectos personales
- ✅ **Drag & drop** deployment
- ✅ **Dominio custom** disponible
- ✅ **CI/CD automático**

### **3. 📦 GitHub Pages**
- ✅ **Gratis** con repositorio público
- ✅ **Integrado con GitHub**
- ✅ **Dominio GitHub** (ej: usuario.github.io/bfs-game)

### **4. 🌍 Surge.sh**
- ✅ **Super simple** - un comando
- ✅ **Gratis** para uso básico
- ✅ **CLI fácil de usar**

## 🔧 **Pasos para Publicar (Vercel - Recomendado)**

### **Paso 1: Preparar el Proyecto**
```bash
# Construir para producción
npm run build

# Verificar que funciona
npm run preview
```

### **Paso 2: Subir a GitHub**
```bash
# Inicializar git (si no lo has hecho)
git init
git add .
git commit -m "Initial commit - BFS Game"

# Crear repositorio en GitHub
# Conectar con GitHub
git remote add origin https://github.com/TU_USUARIO/bfs-game.git
git push -u origin main
```

### **Paso 3: Desplegar en Vercel**
1. **Ir a [vercel.com](https://vercel.com)**
2. **Sign up** con GitHub
3. **Import Project** → Seleccionar tu repositorio
4. **Deploy** → ¡Listo!

## 🎮 **Configuración Específica para tu Proyecto**

### **Verificar package.json**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### **Optimizar para Producción**
```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  base: '/', // Para deployment en root
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
```

## 📋 **Checklist Pre-Deploy**

- [ ] ✅ Proyecto funciona en desarrollo (`npm run dev`)
- [ ] ✅ Build exitoso (`npm run build`)
- [ ] ✅ Preview funciona (`npm run preview`)
- [ ] ✅ Código subido a GitHub
- [ ] ✅ Sin errores en consola del navegador

## 🌐 **URLs de Ejemplo**

Después del deploy tendrás algo como:
- **Vercel:** `https://bfs-game-tu-usuario.vercel.app`
- **Netlify:** `https://bfs-game-123456.netlify.app`
- **GitHub Pages:** `https://tu-usuario.github.io/bfs-game`

## 👥 **Para tus Alumnos**

Una vez publicado, tus alumnos podrán:
- ✅ **Acceder desde cualquier dispositivo**
- ✅ **No necesitar instalar nada**
- ✅ **Practicar BFS interactivamente**
- ✅ **Competir por medallas**

## 🔄 **Actualizaciones Futuras**

Con Vercel/Netlify:
1. **Haces cambios** en tu código
2. **Push a GitHub**
3. **Automáticamente se actualiza** el sitio

## 🎯 **Próximos Pasos**

1. **Ejecutar build** y verificar
2. **Subir a GitHub**
3. **Desplegar en Vercel**
4. **Compartir URL** con alumnos

¿Quieres que te ayude con algún paso específico?