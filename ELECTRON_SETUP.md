# Hyperion OS - Electron Integration Guide

## 📋 Descripción General

Este documento explica cómo funciona la integración de Electron en Hyperion OS para permitir la ejecución de aplicaciones y juegos locales.

## 🏗️ Arquitectura

Hyperion OS ahora funciona en **dos capas**:

### 1. **Renderer (Tu código HTML/JS actual)**
- Se encarga de la interfaz visual
- Interactúa con el usuario
- Envía órdenes de ejecución a través de IPC (Inter-Process Communication)

### 2. **Main Process (main.js)**
- El "Cerebro" del sistema
- Tiene permisos para acceder al sistema de archivos
- Ejecuta programas y juegos reales
- Responde a las órdenes del Renderer

## 📁 Estructura de Archivos

```
d:\Hyperion OS\
├── HYPERION OS .html          # Interfaz principal (Renderer)
├── main.js                      # Proceso principal (Main)
├── preload.js                   # Seguridad IPC
├── package.json                 # Configuración del proyecto
├── launch os.code-workspace     # Workspace de VS Code
└── image_7c289e.jpg            # Imagen de fondo
```

## 🚀 Instalación y Ejecución

### Paso 1: Instalar Node.js
Descarga Node.js desde [nodejs.org](https://nodejs.org/). Asegúrate de instalar la versión LTS.

### Paso 2: Instalar Dependencias
Abre una terminal en la carpeta `d:\Hyperion OS\` y ejecuta:

```bash
npm install
```

Esto instalará automáticamente Electron y todas las dependencias necesarias.

### Paso 3: Ejecutar Hyperion OS
Una vez que se hayan instalado las dependencias, ejecuta:

```bash
npm start
```

O simplemente:

```bash
electron .
```

Hyperion OS se abrirá en pantalla completa.

## 🎮 Cómo Lanzar Juegos Locales

### En la Interfaz:
1. Abre el menú (botón com el ícono negro/púrpura abajo)
2. Haz clic en "📁 Archivos" o en "Desplegar Instancia"
3. Selecciona el tipo: **"Ejecutable Local (Ruta del disco)"**
4. Pega la ruta completa del ejecutable, por ejemplo:
   ```
   C:\Games\DOOM\DOOM.EXE
   C:\Program Files\Steam\steamapps\common\Elden Ring\eldenring.exe
   ```
5. Dale un nombre y una imagen de portada
6. Haz clic en "Instalar"

### Al Hacer Clic en la Instancia:
Si Hyperion OS está ejecutándose como una aplicación Electron, enviará la orden al `main.js`, que ejecutará el programa automáticamente en tu sistema.

### Si Estás en Navegador:
Si abres el archivo HTML directamente en un navegador, verás un mensaje de advertencia indicando que la ejecución local está deshabilitada (esto es por seguridad del navegador).

## 🔧 Desarrollo y Debugging

### Ver la Consola de Desarrollador:
Descomenta la línea en `main.js`:
```javascript
win.webContents.openDevTools();
```

Luego ejecuta nuevamente `npm start`.

### Comandos Útiles:
```bash
npm start          # Inicia Hyperion OS
npm run dev        # Inicia en modo desarrollo
npm run build      # Compila la aplicación
```

## 🛡️ Seguridad

El archivo `preload.js` actúa como intermediario seguro entre el Renderer y el Main Process. Solo permite comunicación a través de IPC, previniendo acceso directo al sistema de archivos desde el código de la interfaz.

## 🎨 Personalización

- **ThemeManager**: Ahora actualiza los temas en tiempo real
- **getSettingsHTML()**: Genera la interfaz de Configuración dinámicamente
- **applySettings()**: Guarda los cambios en localStorage automáticamente

## 📦 Compilación para Distribución

Para crear un instalador de Hyperion OS:

```bash
npm run build
```

Esto generará:
- `Hyperion OS Setup.exe` (Instalador para Windows)
- `Hyperion OS.exe` (Versión portable)

## 🚨 Solución de Problemas

### "No se encuentra npm"
Asegúrate de haber instalado Node.js correctamente y reinicia la terminal.

### "Cannot find module 'electron'"
Ejecuta nuevamente `npm install` en la carpeta del proyecto.

### Los juegos no se lanzan
1. Verifica que la ruta sea correcta
2. Asegúrate de que el archivo sea ejecutable
3. Abre la consola de desarrollador (descomenta `openDevTools()` en main.js)

## 🔮 Próximas Mejoras

- [ ] Sistema de saves sincronizado
- [ ] Lanzador de Steam integrado
- [ ] Monitor de rendimiento en tiempo real
- [ ] Gestión de perfiles de usuario
- [ ] Grabación y transmisión (OBS integrado)

---

**Creado con 💜 para Hyperion OS**
