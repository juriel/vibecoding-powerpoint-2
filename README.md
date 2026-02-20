# Aixa Bot Presentation

Una presentación web interactiva simulando PowerPoint, construida con Lit, Tailwind CSS y Three.js.

## 🚀 Ejecución Local

Sigue estos pasos para levantar el proyecto en tu máquina local:

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm

### Pasos
1.  **Instalar dependencias**:
    ```bash
    npm install
    ```

2.  **Iniciar servidor de desarrollo**:
    ```bash
    npm run dev
    ```
    Esto abrirá la presentación en `http://localhost:5173`.

3.  **Generar build de producción**:
    ```bash
    npm run build
    ```
    Los archivos optimizados se generarán en la carpeta `js/`.

## ☁️ Despliegue en Vercel

Este proyecto utiliza Vite con una configuración de directorios personalizada (`src` como raíz y `js` como salida).

### Pasos para desplegar:

1.  Sube tu código a GitHub/GitLab/Bitbucket.
2.  Importa el proyecto en Vercel.
3.  Vercel detectará la configuración automáticamente gracias al archivo `vercel.json` (Output Directory: `js`).
4.  Haz clic en **Deploy**.

### Nota sobre imágenes
Las imágenes se sirven desde la carpeta `images/` en la raíz del proyecto, configurada como `publicDir` en Vite. Asegúrate de que esta carpeta se suba al repositorio.
