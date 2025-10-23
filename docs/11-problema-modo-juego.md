# 🐛 Problema en Modo Juego - Análisis

## Problema Identificado

```mermaid
flowchart TD
    A["🎮 Usuario selecciona 'Modo Juego'"] --> B["🚀 startGameOrStudy('game')"]
    B --> C["📍 setCurrentStep(0)"]
    C --> D["❓ prepareQuestion(0)"]
    
    D --> E{"🤔 step.type === 'enqueue' && queue.length > 0?"}
    
    E -->|❌ No| F["⏭️ nextStep() automático"]
    E -->|✅ Sí| G["❓ Genera pregunta"]
    
    F --> H["📍 currentStep++"]
    H --> I["❓ prepareQuestion(nuevo paso)"]
    I --> E
    
    G --> J["🎯 Usuario ve pregunta"]
    J --> K["✅ handleAnswer()"]
    K --> L["📍 currentStep++"]
    L --> M["❓ prepareQuestion(siguiente)"]
    M --> E
    
    style E fill:#ffcdd2
    style F fill:#ffcdd2
    note right of E : PROBLEMA: Muy pocos pasos\ntienen type='enqueue'
```

## Tipos de Pasos en el Array

```mermaid
gantt
    title Tipos de Pasos en steps[]
    dateFormat X
    axisFormat %s
    
    section Pasos
    Step 0 (init)      : 0, 1
    Step 1 (dequeue)   : 1, 2  
    Step 2 (enqueue)   : 2, 3
    Step 3 (dequeue)   : 3, 4
    Step 4 (enqueue)   : 4, 5
    Step 5 (dequeue)   : 5, 6
    Step 6 (enqueue)   : 6, 7
    Step 7 (dequeue)   : 7, 8
    Step 8 (enqueue)   : 8, 9
    Step 9 (dequeue)   : 9, 10
    Step 10 (enqueue)  : 10, 11
    Step 11 (dequeue)  : 11, 12
    Step 12 (enqueue)  : 12, 13
```

## Problemas Específicos

### 1. **Condición Muy Restrictiva**
```javascript
// Solo genera preguntas para pasos tipo 'enqueue' con cola no vacía
if (step.type === 'enqueue' && step.queue.length > 0)
```

### 2. **Sin Botón Siguiente en Modo Juego**
```javascript
// El botón siguiente solo aparece en modo estudio
{!step.end && mode === 'study' && <button onClick={nextStep}>Siguiente</button>}
```

### 3. **Lógica de Preguntas Incorrecta**
- Solo pregunta en pasos `enqueue`
- Cuando no hay pregunta, llama `nextStep()` automáticamente
- El usuario pierde control del juego

## Flujo Actual (Problemático)

```mermaid
sequenceDiagram
    participant U as 👤 Usuario
    participant G as 🎮 Modo Juego
    participant P as ❓ prepareQuestion
    participant N as ⏭️ nextStep
    
    U->>G: Inicia modo juego
    G->>P: prepareQuestion(0)
    
    alt Step type !== 'enqueue'
        P->>N: nextStep() automático
        N->>P: prepareQuestion(1)
        P->>N: nextStep() automático (bucle)
    else Step type === 'enqueue'
        P->>U: Muestra pregunta
        U->>G: Responde
        G->>N: nextStep()
        N->>P: prepareQuestion(siguiente)
    end
    
    Note over U,P: Usuario solo ve algunas preguntas\ny pierde control del flujo
```

## Solución Propuesta

### 1. **Expandir Tipos de Preguntas**
- Preguntar en pasos `dequeue`: "¿Qué nodo se procesará?"
- Preguntar en pasos `enqueue`: "¿Qué nodos se agregarán?"

### 2. **Mejorar Control de Flujo**
- Mostrar botón "Siguiente" en modo juego cuando no hay pregunta
- No hacer `nextStep()` automático

### 3. **Lógica de Preguntas Más Inteligente**
- Generar preguntas apropiadas para cada tipo de paso
- Dar más control al usuario

**¿Quieres que implemente estas correcciones?**