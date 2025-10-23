# 🔗 Enlace: currentStep → updateGraph

## Código Clave que Conecta Todo

```javascript
// Líneas 337-343 en App.jsx
useEffect(() => {
  const step = steps[currentStep];  // 📊 Obtiene el paso actual
  if (step && !step.end) {         // 🔍 Verifica que no sea el final
    updateGraph(step);             // 🎨 ¡AQUÍ SE DISPARA updateGraph!
  }
}, [currentStep]);                 // 🎯 Se ejecuta CADA VEZ que currentStep cambia
```

## Flujo Completo de Conexión

```mermaid
sequenceDiagram
    participant User as 👤 Usuario
    participant Button as 🔳 nextStep() o prevStep()
    participant State as 📊 currentStep (State)
    participant Effect as ⚡ useEffect
    participant Update as 🎨 updateGraph()
    participant Visual as 🖼️ Visualización
    
    Note over User,Visual: Usuario presiona "Siguiente"
    
    User->>Button: 🖱️ Clic en botón
    Button->>State: setCurrentStep(currentStep + 1)
    
    Note over State,Effect: React detecta cambio de estado
    
    State->>Effect: 🔔 Notifica cambio en currentStep
    Effect->>Effect: 📋 step = steps[currentStep]
    Effect->>Effect: ❓ if (step && !step.end)
    Effect->>Update: 🚀 updateGraph(step)
    
    rect rgb(255, 240, 240)
    Update->>Update: 🔄 Reset nodos a gris
    Update->>Update: 🟢 Pinta visitados de verde
    Update->>Update: 🔴 Pinta actual de rojo
    end
    
    Update->>Visual: ✨ Actualización visual completa
    Visual->>User: 👁️ Usuario ve el cambio
```

## Funciones que Cambian currentStep

```mermaid
flowchart TD
    subgraph "🎮 Funciones que Modifican currentStep"
        A["⬅️ prevStep()<br/>Línea 265<br/>setCurrentStep(currentStep - 1)"]
        B["➡️ nextStep()<br/>Línea 258<br/>setCurrentStep(currentStep + 1)"]
        C["🎮 handleAnswer()<br/>Línea 292<br/>setCurrentStep(currentStep + 1)"]
        D["🚀 startGameOrStudy()<br/>Línea 249<br/>setCurrentStep(0)"]
    end
    
    subgraph "⚡ useEffect Detector"
        E["📡 useEffect(() => {<br/>  updateGraph(steps[currentStep])<br/>}, [currentStep])"]
    end
    
    subgraph "🎨 Resultado Visual"
        F["🖼️ updateGraph(step)<br/>Actualiza Cytoscape<br/>Cambia colores de nodos"]
    end
    
    A --> E
    B --> E
    C --> E
    D --> E
    E --> F
    
    style E fill:#fff2cc,stroke:#d6b656
    style F fill:#e1f5fe,stroke:#01579b
```

## Ubicación Exacta en el Código

**Archivo:** `src/App.jsx`

**Líneas 337-343:**
```javascript
useEffect(() => {
  const step = steps[currentStep];  // ← currentStep es la dependencia clave
  if (step && !step.end) {
    updateGraph(step);              // ← AQUÍ se dispara updateGraph
  }
}, [currentStep]);                  // ← [currentStep] = se ejecuta cuando cambia
```

**¿Por qué funciona?**
- `useEffect` es un hook de React que se ejecuta cuando sus dependencias cambian
- `[currentStep]` es la dependencia
- Cada vez que `currentStep` cambia (por cualquier función), se ejecuta el efecto
- El efecto llama a `updateGraph(step)` con el nuevo paso

**¡Esta es la conexión mágica que hace que todo funcione automáticamente!**