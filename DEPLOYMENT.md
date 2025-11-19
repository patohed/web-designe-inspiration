# 🚀 Guía de Deployment a Netlify

## Método 1: Deploy desde GitHub (Recomendado)

### Paso 1: Crear repositorio en GitHub

```bash
# Inicializar Git
git init

# Añadir archivos
git add .

# Commit inicial
git commit -m "Initial commit - Mindset Marketing Landing Page"

# Conectar con GitHub (crea el repo primero en github.com)
git remote add origin https://github.com/TU_USUARIO/mindset-marketing.git

# Push
git branch -M main
git push -u origin main
```

### Paso 2: Conectar con Netlify

1. Ve a [netlify.com](https://netlify.com) y crea una cuenta
2. Click en **"Add new site"** → **"Import an existing project"**
3. Selecciona **GitHub** y autoriza
4. Elige tu repositorio `mindset-marketing`
5. Configuración:
   - **Branch to deploy:** `main`
   - **Build command:** (dejar vacío)
   - **Publish directory:** `.` (punto)
6. Click en **"Deploy site"**

¡Listo! Tu sitio estará en `https://nombre-random.netlify.app`

### Paso 3: Personalizar dominio (Opcional)

1. En Netlify → **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Sigue las instrucciones para configurar DNS

---

## Método 2: Deploy con Netlify CLI

### Instalación

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login
netlify login
```

### Deploy Manual

```bash
# Desde la carpeta mindset
cd c:\Users\Admin\Desktop\mindset

# Deploy (draft)
netlify deploy

# Deploy a producción
netlify deploy --prod
```

### Deploy Automático

```bash
# Inicializar sitio
netlify init

# Sigue el wizard para conectar con Git
```

---

## Método 3: Deploy con Drag & Drop

1. Ve a [app.netlify.com/drop](https://app.netlify.com/drop)
2. **Arrastra la carpeta `mindset`** completa
3. ¡Listo! Netlify hace el deploy automáticamente

**Nota:** Este método no tiene Git, así que los updates son manuales.

---

## 🔧 Configuración Avanzada

### Formulario de Contacto con Netlify Forms

Actualiza el formulario en `index.html`:

```html
<form class="contact-form" id="contactForm" 
      name="contact" 
      method="POST" 
      data-netlify="true"
      data-netlify-honeypot="bot-field">
    
    <!-- Hidden field para Netlify -->
    <input type="hidden" name="form-name" value="contact">
    
    <!-- Honeypot anti-spam -->
    <p style="display: none;">
        <label>Don't fill this: <input name="bot-field"></label>
    </p>
    
    <!-- Resto del formulario... -->
</form>
```

Las submissions aparecerán en: **Site settings → Forms**

### Variables de Entorno

Si necesitas API keys:

1. Netlify → **Site settings** → **Environment variables**
2. Añade tus variables
3. Accede desde JS: `process.env.TU_VARIABLE`

### Redirects Personalizados

Ya incluidos en `netlify.toml` y `_redirects`

---

## 📊 Features de Netlify Incluidas

✅ **Deploy Continuo** - Auto-deploy en cada push a Git  
✅ **HTTPS Automático** - SSL gratis con Let's Encrypt  
✅ **CDN Global** - Contenido en edge locations  
✅ **Minificación** - CSS/JS automáticamente optimizados  
✅ **Compresión de Imágenes** - Optimización automática  
✅ **Deploy Previews** - Preview de cada PR  
✅ **Rollback** - Volver a versiones anteriores  
✅ **Analytics** - Stats de tráfico (plan pagado)  

---

## 🔍 Verificación Post-Deploy

### Checklist

- [ ] Sitio carga correctamente
- [ ] Todas las animaciones funcionan
- [ ] Smooth scroll operativo
- [ ] Formulario funciona (si usas Netlify Forms)
- [ ] Links internos funcionan
- [ ] Responsive en móvil/tablet
- [ ] Console sin errores
- [ ] Meta tags para SEO
- [ ] Open Graph para redes sociales

### Test de Performance

1. [PageSpeed Insights](https://pagespeed.web.dev/)
2. [GTmetrix](https://gtmetrix.com/)
3. [WebPageTest](https://www.webpagetest.org/)

---

## 🐛 Troubleshooting

### Problema: Animaciones no funcionan

**Solución:** Verifica que las librerías CDN estén cargando. Mira la consola.

### Problema: 404 en rutas

**Solución:** Ya configurado en `netlify.toml` con SPA fallback.

### Problema: CSS/JS no actualiza

**Solución:** 
1. Hard refresh: `Ctrl + Shift + R`
2. Limpiar cache de Netlify: Site settings → Build & deploy → Clear cache

### Problema: Formulario no funciona

**Solución:** Asegúrate de tener `data-netlify="true"` en el form.

---

## 📱 Dominio Personalizado

### Con dominio propio

1. Compra dominio en: Namecheap, GoDaddy, etc.
2. En Netlify: **Domain settings** → **Add domain**
3. Configura DNS:

```
Type    Name    Value
A       @       75.2.60.5
CNAME   www     tu-sitio.netlify.app
```

4. Espera propagación (hasta 48h)

### Subdirectorio en dominio existente

No recomendado en Netlify. Mejor usar subdomain:
- `marketing.tudominio.com`

---

## 🔄 Workflow de Desarrollo

```bash
# 1. Hacer cambios localmente
# Edita archivos...

# 2. Commit
git add .
git commit -m "Feature: descripción del cambio"

# 3. Push
git push origin main

# 4. Netlify auto-deploys! 🎉
# Recibe email cuando termine
```

---

## 💰 Planes de Netlify

**Starter (Gratis):**
- 100 GB bandwidth/mes
- 300 build minutes/mes
- Formularios: 100 submissions/mes
- Perfecto para este proyecto ✅

**Pro ($19/mes):**
- Más bandwidth
- Analytics
- Background functions
- Password protection

---

## 📞 Soporte

- [Netlify Docs](https://docs.netlify.com/)
- [Netlify Community](https://answers.netlify.com/)
- [Status Page](https://www.netlifystatus.com/)

---

## ✅ Checklist Pre-Deploy

- [x] `netlify.toml` configurado
- [x] `_redirects` creado
- [x] `.gitignore` configurado
- [x] README.md actualizado
- [ ] Meta tags en index.html
- [ ] Favicon.ico añadido
- [ ] Imágenes optimizadas
- [ ] Scripts de analytics (opcional)
- [ ] Formulario configurado para Netlify

---

**¡Tu proyecto está listo para Netlify! 🚀**

URL del sitio: Será generada automáticamente
