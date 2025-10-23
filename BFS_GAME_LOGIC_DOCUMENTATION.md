# 🎮 BFS Game Logic - Documentación Completa

> **💡 Cómo ver mejor los diagramas:**
>
> - Presiona `Ctrl+Shift+V` para abrir el preview de Markdown
> - Usa `Ctrl+K V` para abrir preview en panel lateral
> - O abre este archivo en <https://mermaid.live> para vista completa

## 📋 Descripción General

Este documento explica en detalle la lógica del juego BFS (Breadth-First Search) implementado en React con Cytoscape.js. El juego simula la ejecución paso a paso del algoritmo BFS en un grafo predefinido.

## 🏗️ Arquitectura General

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

## 🔄 Flujo Principal de Navegación

### 1. Flujo de Cambio de Pasos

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

### 2. Control de Estados del Juego

```mermaid
stateDiagram-v2
    [*] --> MenuPrincipal
    
    MenuPrincipal --> ModoEstudio : Seleccionar "Estudio"
    MenuPrincipal --> ModoJuego : Seleccionar "Juego"
    
    state ModoEstudio {
        [*] --> VisualizandoPaso
        VisualizandoPaso --> Anterior : Botón "Anterior"
        VisualizandoPaso --> Siguiente : Botón "Siguiente"
        Anterior --> VisualizandoPaso
        Siguiente --> VisualizandoPaso
        VisualizandoPaso --> Reiniciar : Botón "Reiniciar"
        Reiniciar --> VisualizandoPaso
    }
    
    state ModoJuego {
        [*] --> GenerandoPregunta
        GenerandoPregunta --> EsperandoRespuesta
        EsperandoRespuesta --> VerificandoRespuesta : Usuario responde
        VerificandoRespuesta --> ActualizandoPuntaje
        ActualizandoPuntaje --> GenerandoPregunta : Más pasos
        ActualizandoPuntaje --> FinJuego : Sin más pasos
    }
    
    ModoEstudio --> MenuPrincipal : Botón "Volver"
    ModoJuego --> MenuPrincipal : Botón "Volver"
    FinJuego --> MenuPrincipal : Botón "Volver"
```

## 📚 Estructura de Datos

### Array de Pasos (steps)

```mermaid
flowchart LR
    subgraph "📋 Array steps[]"
        S0["🔹 Step 0<br/>Inicialización<br/>queue: ['A']<br/>visited: ['A']"]
        S1["🔹 Step 1<br/>Dequeue A<br/>queue: []<br/>current: 'A'"]
        S2["🔹 Step 2<br/>Enqueue B,C<br/>queue: ['B','C']<br/>visited: ['A','B','C']"]
        S3["🔹 Step 3<br/>Dequeue B<br/>queue: ['C']<br/>current: 'B'"]
        S4["🔹 ..."]
        
        S0 --> S1 --> S2 --> S3 --> S4
    end
    
    subgraph "🎯 Variables Control"
        CS["currentStep<br/>(índice actual)"]
        CS -.->|"apunta a"| S2
    end
```

### Estructura de un Paso Individual

```mermaid
classDiagram
    class Step {
        +string[] queue
        +string[] visited
        +string current
        +number[] highlight
        +string type
        +boolean end
    }
    
    class StepTypes {
        <<enumeration>>
        init
        dequeue
        enqueue
    }
    
    Step --> StepTypes : type
    
    note for Step "Cada paso contiene:\n- Estado de la cola\n- Nodos visitados\n- Nodo actual\n- Líneas a resaltar\n- Tipo de operación"
```

## 🎨 Sistema de Renderizado

### 1. Proceso de Actualización Visual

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

### 2. Funciones de Renderizado

```mermaid
sequenceDiagram
    participant Main as 🏠 Componente Principal
    participant UG as 🎨 updateGraph()
    participant RS as 📊 renderState()
    participant RP as 💻 renderPseudocode()
    participant CY as 🌐 Cytoscape
    
    Main->>UG: updateGraph(step)
    UG->>CY: Resetear estilos de nodos
    UG->>CY: Aplicar colores según estado
    
    Main->>RS: renderState(step)
    RS->>Main: HTML con Queue, Visited, Current
    
    Main->>RP: renderPseudocode(step.highlight)
    RP->>Main: HTML con líneas resaltadas
```

## 🎲 Lógica del Modo Juego

### 1. Generación de Preguntas

```mermaid
flowchart TD
    A["🎯 prepareQuestion(stepIndex)"] --> B["📊 step = steps[stepIndex]"]
    B --> C{"🤔 step.type === 'enqueue' && queue.length > 0?"}
    
    C -->|Sí| D["✅ Generar pregunta"]
    C -->|No| E["⏭️ nextStep()"]
    
    D --> F["🎯 correct = step.queue[0]"]
    F --> G["🎲 Generar 2 opciones incorrectas"]
    G --> H["🔀 Mezclar opciones aleatoriamente"]
    H --> I["❓ setQuestion({correct, options})"]
    
    subgraph "🎲 Generación de Opciones Incorrectas"
        G1["📝 wrongCandidates = nodes.filter(n => n !== correct)"]
        G2["🎲 Seleccionar 2 nodos aleatorios"]
        G3["🗑️ Remover seleccionados de candidatos"]
        G1 --> G2 --> G3
    end
    
    G --> G1
```

### 2. Manejo de Respuestas

```mermaid
sequenceDiagram
    participant U as 👤 Usuario
    participant H as 🎮 handleAnswer()
    participant S as 📊 Score State
    participant Q as ❓ Question State
    participant CS as 📍 CurrentStep State
    participant PQ as 🎯 prepareQuestion()
    
    U->>H: Selecciona respuesta
    H->>H: ¿Respuesta === correcta?
    
    alt Respuesta Correcta
        H->>S: setScore(score + 1)
    else Respuesta Incorrecta
        H->>S: setScore(score - 1)
    end
    
    H->>Q: setQuestion(null)
    H->>CS: setCurrentStep(currentStep + 1)
    
    alt Quedan más pasos
        H->>PQ: prepareQuestion(currentStep + 1)
    else No quedan pasos
        H->>H: Fin del juego
    end
```

## 🔧 Funciones Principales

### 1. Funciones de Navegación

```mermaid
flowchart LR
    subgraph "⬅️ nextStep()"
        A1["🔍 Verificar: currentStep < steps.length - 1"]
        A2["➕ setCurrentStep(currentStep + 1)"]
        A3["❌ setQuestion(null)"]
        A1 --> A2 --> A3
    end
    
    subgraph "➡️ prevStep()"
        B1["🔍 Verificar: currentStep > 0"]
        B2["➖ setCurrentStep(currentStep - 1)"]
        B3["❌ setQuestion(null)"]
        B1 --> B2 --> B3
    end
```

### 2. Función de Inicialización

```mermaid
flowchart TD
    A["🚀 startGameOrStudy(selectedMode)"] --> B["🎯 setMode(selectedMode)"]
    B --> C["📍 setCurrentStep(0)"]
    C --> D["🏆 setScore(0)"]
    D --> E["▶️ setIsPlaying(true)"]
    E --> F["❌ setQuestion(null)"]
    F --> G{"🤔 ¿selectedMode === 'game'?"}
    
    G -->|Sí| H["❓ prepareQuestion(0)"]
    G -->|No| I["✅ Modo estudio listo"]
```

## 🎯 Análisis del Algoritmo BFS Simulado

### Grafo Utilizado

```mermaid
flowchart TD
    A --> B
    A --> C
    B --> D
    B --> E
    C --> F
    
    style A fill:#ff9999
    style B fill:#99ff99
    style C fill:#99ff99
    style D fill:#99ccff
    style E fill:#99ccff
    style F fill:#99ccff
```

### Secuencia de Ejecución BFS

```mermaid
sequenceDiagram
    participant Q as 📋 Queue
    participant V as ✅ Visited
    participant C as 🎯 Current
    participant P as 🔄 Process
    
    Note over Q,P: Step 0: Inicialización
    Q->>Q: ['A']
    V->>V: ['A']
    
    Note over Q,P: Step 1: Dequeue A
    Q->>C: A (dequeue)
    Q->>Q: []
    C->>C: A
    
    Note over Q,P: Step 2: Process A, enqueue neighbors
    P->>Q: Enqueue B, C
    Q->>Q: ['B', 'C']
    V->>V: ['A', 'B', 'C']
    
    Note over Q,P: Step 3: Dequeue B
    Q->>C: B (dequeue)
    Q->>Q: ['C']
    C->>C: B
    
    Note over Q,P: Step 4: Process B, enqueue neighbors
    P->>Q: Enqueue D, E
    Q->>Q: ['C', 'D', 'E']
    V->>V: ['A', 'B', 'C', 'D', 'E']
    
    Note over Q,P: ...continúa hasta vaciar la cola
```

## 🚨 Posibles Problemas y Mejoras

### 1. Problemas Identificados

```mermaid
flowchart TD
    subgraph "⚠️ Problemas Potenciales"
        P1["🔍 prepareQuestion():<br/>Asume queue[0] es siempre correcto"]
        P2["🔄 handleAnswer():<br/>Condición de finalización inconsistente"]
        P3["📊 steps[] hardcodeado:<br/>Posibles errores en secuencia BFS"]
        P4["🎨 updateGraph():<br/>No maneja errores de nodos inexistentes"]
    end
    
    subgraph "✅ Mejoras Sugeridas"
        S1["🛠️ Validación de datos en steps[]"]
        S2["🔄 Generación dinámica de pasos BFS"]
        S3["🎯 Mejores validaciones en preguntas"]
        S4["📝 Manejo de errores en renderizado"]
    end
    
    P1 --> S3
    P2 --> S1
    P3 --> S2
    P4 --> S4
```

### 2. Flujo de Debugging Recomendado

```mermaid
flowchart LR
    subgraph "🔧 Puntos de Breakpoint Recomendados"
        B1["🎯 updateGraph()<br/>Línea 233"]
        B2["🚀 startGameOrStudy()<br/>Línea 258"]
        B3["⬅️➡️ nextStep()/prevStep()<br/>Líneas 266-277"]
        B4["❓ prepareQuestion()<br/>Línea 277"]
        B5["🎮 handleAnswer()<br/>Línea 292"]
    end
    
    B1 --> B2 --> B3 --> B4 --> B5
```

## 📊 Resumen de Componentes

```mermaid
mindmap
  root((🎮 BFS Game))
    (📱 UI Components)
      [🏠 Pantalla Principal]
      [🔳 Botones Navegación]
      [🌐 Grafo Cytoscape]
      [📝 Estado Textual]
      [💻 Pseudocódigo]
    (🧠 Estado Global)
      [🎯 mode]
      [📍 currentStep]
      [🏆 score]
      [▶️ isPlaying]
      [❓ question]
    (⚙️ Funciones Core)
      [🎨 updateGraph]
      [⬅️➡️ nextStep/prevStep]
      [❓ prepareQuestion]
      [🎮 handleAnswer]
      [📊 renderState]
    (📊 Datos)
      [📋 steps array]
      [🌐 graph structure]
      [🔤 pseudocode]
      [🎯 nodes]
```

---

## 🏁 Conclusión

Este juego BFS utiliza una **simulación estática** basada en un array predefinido de pasos, donde cada cambio de estado se logra mediante la navegación por índices. No hay una cola real ejecutándose, sino que cada paso contiene una "fotografía" del estado del algoritmo BFS en ese momento específico.

La navegación se controla mediante `currentStep` que actúa como un puntero al array `steps[]`, y la visualización se actualiza automáticamente gracias a React's `useEffect` que detecta cambios en este índice.