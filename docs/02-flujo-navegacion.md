# 🔄 Flujo de Navegación

## Flujo de Cambio de Pasos

```mermaid
sequenceDiagram
    participant U as 👤 Usuario
    participant B as 🔳 Botón Siguiente/Anterior
    participant S as 📊 State (currentStep)
    participant E as ⚡ useEffect
    participant UG as 🎨 updateGraph()
    participant R as 🖼️ Render
    
    U->>B: Hace clic en "Siguiente"
    B->>S: setCurrentStep(currentStep + 1)
    S->>E: Dispara useEffect([currentStep])
    E->>UG: updateGraph(steps[newStep])
    
    rect rgb(255, 230, 230)
    UG->>UG: Reset todos los nodos a gris
    UG->>UG: Pinta visitados de verde
    UG->>UG: Pinta actual de rojo
    end
    
    UG->>R: Actualiza visualización
    R->>U: Muestra nueva pantalla
```

**Este diagrama muestra exactamente qué pasa cuando presionas "Siguiente" o "Anterior".**