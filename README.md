# Gennai - Páginas Legales

Páginas legales para cumplimiento con Meta/Facebook para la aplicación Gennai.

## 🚀 Tecnologías

- **Node.js + Express**: Backend rápido y ligero
- **Tailwind CSS**: Framework de CSS para diseño responsivo
- **HTML5**: Estructura semántica
- **CSS personalizado**: Efectos visuales y animaciones

## 📁 Estructura del proyecto

```
meta-legal-pages/
├── server.js          # Servidor Express
├── package.json       # Dependencias y scripts
├── public/            # Archivos estáticos
│   ├── logo.png      # Logo de Gennai
│   └── styles.css    # Estilos personalizados
└── views/            # Páginas HTML
    ├── index.html    # Página principal
    ├── politica.html # Política de Privacidad
    ├── terminos.html # Términos del Servicio
    └── eliminar.html # Eliminación de Datos
```

## 🌐 URLs disponibles

- `/` - Página principal
- `/politica-de-privacidad` - Política de Privacidad
- `/terminos-del-servicio` - Términos del Servicio  
- `/eliminar-datos` - Eliminación de Datos

### Redirecciones compatibles:
- `/politica` → `/politica-de-privacidad`
- `/terminos` → `/terminos-del-servicio`
- `/eliminar` → `/eliminar-datos`

## 🛠️ Instalación y uso

### Desarrollo local:

```bash
# Instalar dependencias
npm install

# Ejecutar servidor
npm start
```

El servidor estará disponible en `http://localhost:3000`

### Despliegue en Railway:

1. **Conectar repositorio**: Conecta tu repositorio de GitHub a Railway
2. **Configuración automática**: Railway detectará automáticamente el `package.json`
3. **Variables de entorno**: No se requieren variables adicionales
4. **Deploy**: Railway ejecutará `npm start` automáticamente

## 📋 Cumplimiento con Meta/Facebook

### ✅ Política de Privacidad

- ✅ URL pública con HTTPS
- ✅ Describe qué datos se recopilan
- ✅ Explica cómo se usan los datos
- ✅ Detalla el proceso de eliminación
- ✅ Información de contacto clara

### ✅ Términos del Servicio

- ✅ Condiciones de uso claras
- ✅ Cumplimiento con políticas de Meta
- ✅ Limitaciones de responsabilidad
- ✅ Proceso de suspensión

### ✅ Eliminación de Datos

- ✅ Proceso claro y detallado
- ✅ Múltiples métodos de contacto
- ✅ Tiempo de procesamiento definido
- ✅ Plantilla de solicitud incluida

## 🎨 Características de diseño

- **Responsive**: Adaptado a móviles y escritorio
- **Tema oscuro**: Colores morados y negro como solicitado
- **Efectos visuales**: Gradientes, sombras y animaciones
- **Logo integrado**: Logo de Gennai con efectos de brillo
- **Navegación intuitiva**: Enlaces entre páginas y botones de acción

## 📞 Contacto

Para soporte: sxntiagoad@gmail.com

## 🔗 Información para Facebook

Cuando configures tu app de Facebook, usa estas URLs:

- **Política de Privacidad**: `https://tu-dominio.railway.app/politica-de-privacidad`
- **Términos del Servicio**: `https://tu-dominio.railway.app/terminos-del-servicio`  
- **Eliminación de Datos**: `https://tu-dominio.railway.app/eliminar-datos`

> **Nota**: Reemplaza `tu-dominio.railway.app` con el dominio real que te asigne Railway.
