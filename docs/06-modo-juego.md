# 🎲 Lógica del Modo Juego

## Generación de Preguntas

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

## Manejo de Respuestas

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

**Estos diagramas muestran cómo funciona el modo juego: generación de preguntas y manejo de respuestas.**