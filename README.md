# ✅ TaskFlow - Todo App Professional

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)
![LocalStorage](https://img.shields.io/badge/LocalStorage-FF9900?style=for-the-badge&logo=localstorage&logoColor=white)

> **Una aplicación moderna para gestionar tus tareas diarias** con persistencia de datos, búsqueda en tiempo real, filtros inteligentes y un diseño oscuro profesional.  
> *Organiza, edita, completa y elimina tus tareas de forma intuitiva.*

## Demo en vivo
<img width="1918" height="866" alt="img3" src="https://github.com/user-attachments/assets/ff3246ca-c294-43b0-8df2-2de680cde322" />




**¡Pruébala ahora!** → [TaskFlow App en GitHub Pages](https://lovecraftiancode.github.io/TaskFlow/)

## Tabla de Contenidos
- [Sobre este proyecto](#sobre-este-proyecto)
- [Características principales](#características-principales)
- [Capturas de pantalla](#capturas-de-pantalla)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Conceptos aprendidos](#conceptos-aprendidos)
- [Explicación del código](#explicación-del-código)
- [Cómo ejecutar localmente](#cómo-ejecutar-localmente)
- [Autor](#autor)

## Sobre este proyecto

**TaskFlow** es una aplicación web de gestión de tareas (ToDo App) desarrollada con JavaScript puro, HTML5 y CSS3. El proyecto fue creado siguiendo el tutorial de **freeCodeCamp** sobre localStorage, pero he añadido múltiples mejoras para hacerla más completa y profesional.

### Motivación
Practicar y demostrar habilidades en:
- Manipulación del **DOM** de manera eficiente
- Uso de **localStorage** para persistencia de datos
- **Manejo de eventos** complejos (formularios, modales, filtros)
- **Diseño responsive** y moderno con CSS Grid y Flexbox
- **Sanitización de datos** para prevenir errores con caracteres especiales

### Objetivo
Crear una aplicación **100% funcional sin frameworks**, demostrando buenas prácticas de código, organización de funciones y experiencia de usuario pulida.

## Características principales

| Característica | Descripción |
|----------------|-------------|
| **Agregar tareas** | Formulario con título (requerido), fecha y descripción |
| **Editar tareas** | Modifica cualquier tarea existente con un solo clic |
| **Eliminar tareas** | Eliminación con confirmación para evitar errores |
| **Completar tareas** | Checkbox para marcar tareas como hechas (se tachan) |
| **Búsqueda en tiempo real** | Filtra tareas por título o descripción mientras escribes |
| **Filtros inteligentes** | Ver todas, pendientes o completadas |
| **Estadísticas dinámicas** | Total, pendientes y completadas en tiempo real |
| **Persistencia local** | Datos guardados automáticamente en localStorage |
| **Sanitización** | Elimina caracteres especiales que puedan romper IDs |
| **Diseño responsive** | Funciona perfectamente en móvil, tablet y desktop |
| **Tema oscuro profesional** | Paleta de colores verde/esmeralda sobre fondo slate |
| **Animaciones suaves** | Transiciones y efectos hover para mejor UX |

## Capturas de pantalla

### Vista principal - Tareas pendientes
<img width="1918" height="866" alt="img3" src="https://github.com/user-attachments/assets/ff3246ca-c294-43b0-8df2-2de680cde322" />

### Formulario para agregar/editar tareas
<img width="1906" height="863" alt="img2" src="https://github.com/user-attachments/assets/24b5b909-5aab-41a9-8d4f-21a9b32eb6f1" />

### Estadísticas
<img width="1912" height="862" alt="img4" src="https://github.com/user-attachments/assets/b46f5ecc-e762-45d7-a5d7-1a741c11c70c" />


### Modal de confirmación
<img width="555" height="838" alt="img5" src="https://github.com/user-attachments/assets/87730f9c-b368-4805-9f49-b09560cb2adc" />




## Tecnologías utilizadas

| Tecnología | Uso |
|------------|-----|
| **HTML5** | Estructura semántica, formularios, diálogos modales |
| **CSS3** | Grid, Flexbox, animaciones, variables CSS, media queries |
| **JavaScript ES6+** | Manipulación del DOM, eventos, localStorage, arrays |
| **LocalStorage API** | Persistencia de datos en el navegador |
| **Git & GitHub Pages** | Control de versiones y despliegue |

## Conceptos aprendidos

### Manejo del DOM y eventos
```javascript
// Event listener con prevención de recarga
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addOrUpdateTask();
});
```

### Uso de localStorage
```javascript
// Guardar datos (convertir a JSON)
localStorage.setItem("data", JSON.stringify(taskData));

// Recuperar datos (convertir de JSON)
const taskData = JSON.parse(localStorage.getItem("data")) || [];
```

### Destructuración de objetos
```javascript
taskData.forEach(({ id, title, date, description, completed }) => {
  // Usar las propiedades directamente
  console.log(title, description);
});
```

### Función de sanitización
```javascript
const removeSpecialChars = (val) => {
  return val.trim().replace(/[^A-Za-z0-9\-\sáéíóúüñ]/g, '');
};

// Uso para IDs seguros
id: `${removeSpecialChars(title).toLowerCase().split(" ").join("-")}-${Date.now()}`
```

### Filtros y búsqueda en tiempo real
```javascript
const getFilteredTasks = () => {
  let filtered = [...taskData];
  
  // Filtrar por estado (pendiente/completada)
  if (currentFilter === "pending") {
    filtered = filtered.filter(t => !t.completed);
  } else if (currentFilter === "completed") {
    filtered = filtered.filter(t => t.completed);
  }
  
  // Filtrar por búsqueda
  if (searchQuery) {
    filtered = filtered.filter(t => 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  
  return filtered;
};
```

### Actualización dinámica de estadísticas
```javascript
const updateStats = () => {
  const totalTasks = taskData.length;
  const completedTasks = taskData.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  
  // Actualizar UI con los nuevos valores
  document.querySelector('.stat-number').textContent = totalTasks;
 
};
```

### Modal con dialog API
```javascript
// Abrir modal de confirmación
confirmCloseDialog.showModal();

// Cerrar modal
confirmCloseDialog.close();
```

### Checkbox con tachado de texto
```javascript
// En el HTML generado dinámicamente
<input type="checkbox" ${completed ? 'checked' : ''} 
       onchange="toggleComplete('${id}')">
<p><strong>Title:</strong> ${completed ? `<s>${title}</s>` : title}</p>
```

## Explicación del código

### Tabla 1 - Variables principales
| Variable | Tipo | Descripción |
|----------|------|-------------|
| `taskData` | `Array` | Almacena todas las tareas del usuario |
| `currentTask` | `Object` | Tarea que se está editando actualmente |
| `currentFilter` | `String` | Filtro activo: 'all', 'pending' o 'completed' |
| `searchQuery` | `String` | Texto de búsqueda en tiempo real |
| `tasksContainer` | `Element` | Contenedor DOM donde se renderizan las tareas |

### Tabla 2 - Funciones clave
| Función | Responsabilidad |
|---------|----------------|
| `addOrUpdateTask()` | Agrega nueva tarea o actualiza existente |
| `updateTaskContainer()` | Renderiza todas las tareas en el DOM |
| `deleteTask()` | Elimina una tarea con confirmación |
| `editTask()` | Prepara el formulario para edición |
| `toggleComplete()` | Marca/desmarca tarea como completada |
| `getFilteredTasks()` | Aplica filtros y búsqueda activos |
| `updateStats()` | Actualiza contadores de estadísticas |
| `removeSpecialChars()` | Sanitiza strings para IDs seguros |
| `reset()` | Limpia el formulario y cierra modales |

### Tabla 3 - Eventos soportados
| Evento | Elemento | Función |
|--------|----------|---------|
| `submit` | Formulario de tareas | `addOrUpdateTask()` |
| `click` | Botón "Add New Task" | Abrir formulario |
| `click` | Botón "Edit" | `editTask()` |
| `click` | Botón "Delete" | `deleteTask()` |
| `change` | Checkbox de tarea | `toggleComplete()` |
| `input` | Barra de búsqueda | Filtrar tareas |
| `click` | Botones de filtro | Cambiar `currentFilter` |

## Cómo ejecutar localmente

### Requisitos
- Navegador web (Chrome, Firefox, Edge, Safari)
- Opcional: VS Code con Live Server

```Bash
# 1. Clonar el repositorio
git clone https://lovecraftiancode.github.io/TaskFlow/
cd taskflow-app

# 2. Opción A: Abrir directamente
# Haz doble clic en index.html

# 3. Opción B: Con Live Server (recomendado)
npx live-server
```
## Autor
@LovecraftianCode
