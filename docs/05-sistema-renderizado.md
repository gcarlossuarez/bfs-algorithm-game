# 🎨 Sistema de Renderizado

```mermaid
flowchart TD
    A["🎯 Cambio en currentStep"] --> B["⚡ useEffect se dispara"]
    B --> C["📊 Obtener step = steps[currentStep]"]
    C --> D{"🤔 ¿Es paso final?"}
    
    D -->|No| E["🎨 updateGraph(step)"]
    D -->|Sí| F["✅ Mostrar 'Algoritmo completado'"]
    
    E --> G["🔄 Reset: todos los nodos a gris"]
    G --> H["🟢 Pintar visitados de verde"]
    H --> I["🔴 Pintar current de rojo"]
    I --> J["📝 Actualizar texto (Queue, Visited, Current)"]
    J --> K["💡 Resaltar líneas de pseudocódigo"]
    K --> L["🖼️ Renderizado final"]
    
    F --> L
```

**Este diagrama muestra el proceso completo de actualización visual cuando cambias de paso.**