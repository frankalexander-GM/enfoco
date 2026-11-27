# 🌳 EnFoco — Anti-Procrastinación Gamificada

App web móvil estilo **Duolingo / Claymorphism** para vencer la procrastinación:
bloques de estudio con recordatorios reales, tips motivadores, XP, racha, notas de
trabajo y **Arbolín**, el árbol que crece mientras estudias (estilo Forest).
Todo en HTML/CSS/JS puro, sin build ni dependencias.

## ✨ Funciones

- 🎨 **Estética Clay 3D**: botones táctiles con relieve que se hunden al tocarlos (vibración + sonido), tarjetas con volumen y colores vibrantes.
- 🌳 **Arbolín, tu árbol**: crece de verdad con cada sesión — Brote → Arbolito → Frondoso (con frutos 🍒) → Majestuoso (con flores 🌸). Tócalo, cambia de ánimo (feliz, triste, sorprendido, dormido) y se ve más grande con cada XP.
- 📝 **Notas de trabajo**: anota qué vas a trabajar, márcalas como completadas (+5 XP) o arranca una sesión de enfoque directo desde una nota (botón ⚡).
- 🔔 **Notificaciones reales**: permiso al entrar y recordatorio con botones *"¡Voy a empezar!"* y *"Posponer 10 min"* (vía Service Worker).
- 💡 **Tips motivadores**: tarjeta con 40 tips tipo
- 🗓️ **Calendario de rachas**: vista mensual con ✓ días completados, 🌟 días perfectos y navegación por meses. Stats incluidas: racha actual, mejor racha, días perfectos y horas totales de enfoque. Toca cualquier día y recuerda qué lograste ese día.
- 🏆 **14 logros desbloqueables**: medallas tipo "Primer paso", "Semana de oro", "Madrugador", "Búho sabio", "Rescatista"... con fecha de conquista, vista propia y barra de progreso. "¿Sabías que...?" y frases de "¡No te salgas!". Rota sola en Inicio, aparece durante el enfoque y en cada celebración.
- 💪 **Modo rescate (sin castigo)**: si un bloque se pasa, lo recuperas con un toque. Aquí no hay vidas perdidas ni frustración.
- ⚡ **Modo Enfoque**: pantalla completa, temporizador 3D en anillo, pantalla que no se apaga, XP por minuto concentrado.
- 🏆 **Gamificación**: XP (+2/min, +20 bonus, +30 día perfecto, +5 por nota), niveles cada 100 XP, racha 🔥 de días consecutivos.
- 📲 **PWA instalable**: menú de Chrome → "Instalar aplicación" → ícono propio y pantalla completa.
- 💾 Todo se guarda en tu dispositivo (localStorage). Sin cuentas, sin servidores.

## 🚀 Publicarla en GitHub Pages (2 minutos, sin instalar nada)

1. Crea un repositorio nuevo en GitHub con el nombre `enfoco` y márcalo **público** (Pages gratis requiere repo público).
2. En la página inicial del repo, pulsa **"uploading an existing file"** y arrastra los 6 archivos de este proyecto (`index.html`, `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png`, `.nojekyll`). Commit changes.
3. Ve a **Settings → Pages** → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)` → **Save**.
4. Espera ~1 minuto y tu app estará en:
   `https://TU_USUARIO.github.io/enfoco/`

### Con git por consola (alternativa)

```bash
git init
git add .
git commit -m "EnFoco v4"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/enfoco.git
git push -u origin main
# luego: Settings → Pages → main /root → Save
```

## 📱 Tenerla en el celular

1. Abre `https://TU_USUARIO.github.io/enfoco/` en **Chrome (Android)**.
2. Pulsa **"🔔 Activar notificaciones"** y acepta el permiso.
3. Menú ⋮ de Chrome → **"Instalar aplicación"** (o "Agregar a pantalla de inicio").
4. ¡Listo! Se abre a pantalla completa como app nativa y con notificaciones.

> iOS (Safari 16.4+): Compartir → "Agregar a pantalla de inicio". Las notificaciones
> web en iOS funcionan solo con la PWA instalada y tienen algunas limitaciones.

> Por qué GitHub Pages y no un archivo suelto: las notificaciones web y la
> instalación como app **exigen HTTPS**, y Pages te lo da gratis.

## 🎮 Cómo funciona

- Crea bloques (nombre, ícono, color, hora, duración) desde el botón **＋**.
- Cuando llegue la hora: suena alarma, vibra y salta la notificación con acciones.
  Tienes 15 min de gracia; si se pasa, aparece el botón 💪 Rescatar (sin castigo, lo retomas cuando quieras).
- En **📝 Notas**: escribe tu tarea, dale ＋ y listo. Completa una nota = +5 XP para Arbolín; el botón ⚡ de una nota abre un enfoque de 25 min con su nombre.
- Pulsa **⚡ Enfoque** en la barra inferior para empezar el siguiente bloque pendiente.
- En **⚙️ Ajustes**: probar notificaciones, crear un "Bloque relámpago" de prueba (2 min), sonidos/vibración, borrar bloques, reiniciar progreso.

## 📦 Convertirla en APK (Capacitor)

Con Node.js y Android Studio en tu PC:

```bash
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init EnFoco com.tunombre.enfoco --web-dir .
npx cap add android
npx cap open android   # Android Studio → Build > Build APK(s)
```

APK resultante: `android/app/build/outputs/apk/debug/app-debug.apk`.

---

Hecho con 💜 para procrastinar menos. ¡A romper rachas... de productividad!
