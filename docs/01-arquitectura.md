# 🏗️ Arquitectura General del BFS Game

```mermaid
flowchart TB
    subgraph "🎮 Aplicación BFS Game"
        A["🏠 Pantalla Principal"] --> B{"🎯 Seleccionar Modo"}
        B -->|Estudio| C["📚 Modo Estudio"]
        B -->|Juego| D["🎲 Modo Juego"]
        
        C --> E["⬅️➡️ Navegación Manual"]
        D --> F["❓ Preguntas Interactivas"]
        
        E --> G["🎨 Actualización Visual"]
        F --> G
        G --> H["📊 Renderizado Final"]
    end
```

**Este diagrama muestra la estructura principal de la aplicación BFS Game.**