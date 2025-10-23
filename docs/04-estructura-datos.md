# 📋 Estructura de Datos - Array de Pasos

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

**Este diagrama muestra cómo funciona el array `steps[]` y la variable `currentStep` que controla la navegación.**