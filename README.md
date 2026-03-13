# Oasis — Sistema de Gestión Veterinaria

Oasis es una aplicación web para la gestión integral de una clínica veterinaria. Permite administrar propietarios, mascotas, citas médicas e historiales clínicos desde un panel de administración seguro con acceso exclusivo para el administrador del sistema.

---

## Características principales

- **Panel de administración** con estadísticas en tiempo real del sistema
- **Gestión de propietarios** con búsqueda y operaciones CRUD completas
- **Gestión de mascotas** con vista detallada de citas, historial y ficha clínica
- **Gestión de citas** con vista en lista y calendario mensual, resaltado de citas próximas
- **Historial médico** con registro de consultas, diagnósticos y seguimientos pendientes
- **Autenticación segura** con rutas protegidas para el administrador
- **Persistencia de datos** en localStorage sin necesidad de backend

---

## Tecnologías

| Tecnología | Versión | Uso                      |
| ---------- | ------- | ------------------------ |
| Angular    | 17+     | Framework principal      |
| TypeScript | 5+      | Tipado estático y POO    |
| Bootstrap  | 5       | Estilos y componentes UI |

---

## Instalación y ejecución

### Requisitos previos

- Node.js 18 o superior
- Angular CLI 17 o superior

```bash
npm install -g @angular/cli
```

### Pasos

1. Clona el repositorio

```bash
git clone https://github.com/milerflores/gestion-clinica-veterinaria.git
cd gestion-clinica-veterinaria
```

2. Instala las dependencias

```bash
npm install
```

3. Ejecuta el servidor de desarrollo

```bash
ng serve
```

4. Abre el navegador en `http://localhost:4200`

---

## Scripts disponibles

```bash
ng serve          # Servidor de desarrollo
ng build          # Compilar para producción
ng build --watch  # Compilar en modo watch
```
