# 🧪 Prueba de Diagramas Mermaid

## Diagrama Simple

```mermaid
flowchart TD
    A[Inicio] --> B{¿Funciona?}
    B -->|Sí| C[✅ Excelente]
    B -->|No| D[❌ Problema]
    
    style A fill:#e1f5fe
    style C fill:#c8e6c9
    style D fill:#ffcdd2
```

## Diagrama de Secuencia

```mermaid
sequenceDiagram
    participant Usuario
    participant Sistema
    
    Usuario->>Sistema: Hacer clic
    Sistema-->>Usuario: Respuesta
    Usuario->>Sistema: ¿Se ve bien?
    Sistema-->>Usuario: ¡Debería verse perfecto!
```

## Diagrama de Estados

```mermaid
stateDiagram-v2
    [*] --> Probando
    Probando --> Funciona : ✅ Se ve bien
    Probando --> NoFunciona : ❌ No se ve
    Funciona --> [*]
    NoFunciona --> Arreglando
    Arreglando --> Funciona
```

---

**Instrucciones:**
1. Presiona `Ctrl+Shift+V` para ver el preview
2. O usa `Ctrl+K V` para preview lateral
3. Si no funciona, me avisas y probamos otra cosa