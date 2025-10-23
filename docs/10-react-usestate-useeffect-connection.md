# 🔗 Conexión: useState ↔ useEffect en React

## El Enlace Mágico de React

```javascript
// Línea 6 en App.jsx
const [currentStep, setCurrentStep] = useState(0);  // ← DECLARACIÓN del estado

// Líneas 337-343 en App.jsx
useEffect(() => {
  const step = steps[currentStep];  // ← REFERENCIA al estado
  if (step && !step.end) {
    updateGraph(step);
  }
}, [currentStep]);                  // ← DEPENDENCIA del estado
```

## Cómo React Conecta useState con useEffect

```mermaid
sequenceDiagram
    participant React as ⚛️ React Engine
    participant State as 📊 currentStep (useState)
    participant Effect as ⚡ useEffect
    participant Component as 🏠 App Component
    
    Note over React,Component: Inicialización del Componente
    
    React->>State: 🚀 useState(0) crea currentStep = 0
    React->>Effect: 📝 Registra useEffect con dependencia [currentStep]
    React->>Component: ✅ Componente listo
    
    Note over React,Component: Usuario cambia paso
    
    Component->>State: 🔄 setCurrentStep(1)
    State->>React: 🔔 "¡currentStep cambió de 0 a 1!"
    React->>React: 🔍 Busca todos los useEffect que dependen de currentStep
    React->>Effect: 🚨 "currentStep cambió, ejecuta tu callback"
    Effect->>Effect: 🎨 updateGraph(steps[1])
    
    Note over React,Component: React mantiene esta conexión automáticamente
```

## Sistema de Dependencias de React

```mermaid
flowchart TD
    subgraph "📊 Estado (useState)"
        A["🎯 currentStep<br/>Valor actual: 0, 1, 2, etc."]
        B["⚙️ setCurrentStep<br/>Función para cambiar el valor"]
    end
    
    subgraph "⚛️ React Internal System"
        C["🔍 Dependency Tracker<br/>Vigila cambios en currentStep"]
        D["📋 Effect Registry<br/>Lista de useEffect registrados"]
        E["🔄 Re-render Engine<br/>Ejecuta efectos cuando hay cambios"]
    end
    
    subgraph "⚡ useEffect"
        F["📝 Callback Function<br/>() => updateGraph(steps[currentStep])"]
        G["📌 Dependencies Array<br/>[currentStep]"]
    end
    
    A -.->|"React vigila"| C
    B -.->|"Notifica cambios a"| C
    C -->|"Cambio detectado"| E
    G -.->|"Registra dependencia"| D
    D -->|"Busca efectos afectados"| E
    E -->|"Ejecuta callback"| F
    
    style C fill:#fff2cc,stroke:#d6b656
    style E fill:#f8cecc,stroke:#b85450
```

## ¿Dónde se Da Esta Relación?

### 1. **Declaración del Estado (Línea 6)**
```javascript
const [currentStep, setCurrentStep] = useState(0);
```
- React **registra internamente** que existe un estado llamado `currentStep`
- React **asigna un identificador único** a este estado
- React **prepara el sistema de tracking** para este valor

### 2. **Declaración del useEffect (Líneas 337-343)**
```javascript
useEffect(() => {
  // callback function
}, [currentStep]);  // ← Array de dependencias
```
- React **lee el array de dependencias** `[currentStep]`
- React **establece una conexión interna** entre el estado `currentStep` y este efecto
- React **agrega este efecto a su registro** de efectos que dependen de `currentStep`

### 3. **Sistema Interno de React**

```mermaid
classDiagram
    class ReactInternals {
        +stateRegistry: Map
        +effectRegistry: Map
        +dependencyTracker: WeakMap
        +scheduleUpdate()
        +runEffects()
    }
    
    class StateHook {
        +value: any
        +setValue: function
        +dependencies: Set
    }
    
    class EffectHook {
        +callback: function
        +dependencies: Array
        +cleanup: function
    }
    
    ReactInternals --> StateHook : manages
    ReactInternals --> EffectHook : manages
    StateHook --> EffectHook : triggers
    
    note for ReactInternals "React mantiene un registro interno\nde todos los estados y efectos"
    note for StateHook "currentStep está aquí\ncon su función setCurrentStep"
    note for EffectHook "useEffect está aquí\ncon [currentStep] como dependencia"
```

## Proceso Interno de React

```mermaid
flowchart TD
    A["🚀 Component Mount"] --> B["📝 React registra useState(currentStep)"]
    B --> C["📝 React registra useEffect con [currentStep]"]
    C --> D["🔗 React conecta currentStep ↔ useEffect"]
    D --> E["✅ Sistema listo"]
    
    E --> F["📞 setCurrentStep(newValue) llamado"]
    F --> G["🔄 React actualiza currentStep internamente"]
    G --> H["🔍 React busca efectos dependientes"]
    H --> I["📋 Encuentra useEffect con [currentStep]"]
    I --> J["⚡ Ejecuta callback del useEffect"]
    J --> K["🎨 updateGraph() se ejecuta"]
    
    style D fill:#e1f5fe,stroke:#01579b
    style H fill:#fff2cc,stroke:#d6b656
```

## **Respuesta Directa:**

**La relación se establece en 3 lugares:**

1. **Línea 6:** `const [currentStep, setCurrentStep] = useState(0);` - React registra el estado
2. **Línea 343:** `}, [currentStep]);` - React conecta el efecto con el estado
3. **Internamente:** React mantiene un sistema que vigila `currentStep` y ejecuta el `useEffect` cuando cambia

**¡La "magia" es que React automáticamente gestiona esta conexión por nosotros!**