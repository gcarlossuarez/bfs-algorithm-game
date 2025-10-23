# 🎯 Análisis del Algoritmo BFS

## Grafo Utilizado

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

## Secuencia de Ejecución BFS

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

**Este diagrama muestra la ejecución real del algoritmo BFS en el grafo del juego.**