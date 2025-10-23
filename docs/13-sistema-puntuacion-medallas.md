# 🏆 Sistema de Puntuación y Medallas

## 📊 **Cálculo de Puntuación Máxima**

### **Función `calculateMaxScore()`**
```javascript
const calculateMaxScore = () => {
  let maxQuestions = 0;
  steps.forEach(step => {
    if (step.type === 'init' || 
        (step.type === 'dequeue' && step.current) || 
        (step.type === 'enqueue' && step.queue && step.queue.length > 0)) {
      maxQuestions++;
    }
  });
  return maxQuestions;
};
```

### **Tipos de Pasos que Generan Preguntas**
```mermaid
pie title Distribución de Preguntas por Tipo
    "init (1 pregunta)" : 1
    "dequeue (6 preguntas)" : 6
    "enqueue (6 preguntas)" : 6
```

**Total de preguntas posibles: 13**

## 🏅 **Sistema de Medallas**

```mermaid
flowchart TD
    A["📊 Puntuación Final"] --> B{"💯 Calcular Porcentaje"}
    B --> C{"🎯 Determinar Medalla"}
    
    C -->|90-100%| D["🥇 Oro<br/>'¡Excelente! Dominas el algoritmo BFS'"]
    C -->|75-89%| E["🥈 Plata<br/>'¡Muy bien! Buen conocimiento del BFS'"]
    C -->|60-74%| F["🥉 Bronce<br/>'¡Bien! Sigue practicando el BFS'"]
    C -->|40-59%| G["🏅 Participación<br/>'Continúa estudiando el algoritmo'"]
    C -->|0-39%| H["📚 Estudiante<br/>'Te recomendamos revisar la teoría'"]
    
    style D fill:#FFD700
    style E fill:#C0C0C0
    style F fill:#CD7F32
    style G fill:#87CEEB
    style H fill:#FFA07A
```

### **Criterios de Medallas**

| Medalla | Porcentaje | Puntuación (de 13) | Mensaje |
|---------|------------|---------------------|---------|
| 🥇 Oro | 90-100% | 12-13 puntos | ¡Excelente! Dominas el algoritmo BFS |
| 🥈 Plata | 75-89% | 10-11 puntos | ¡Muy bien! Buen conocimiento del BFS |
| 🥉 Bronce | 60-74% | 8-9 puntos | ¡Bien! Sigue practicando el BFS |
| 🏅 Participación | 40-59% | 5-7 puntos | Continúa estudiando el algoritmo |
| 📚 Estudiante | 0-39% | 0-4 puntos | Te recomendamos revisar la teoría |

## 🎮 **Pantalla de Resultados Finales**

### **Información Mostrada**
- **Medalla obtenida** con emoji y nombre
- **Mensaje motivacional** específico
- **Puntuación detallada**: X / 13
- **Porcentaje de aciertos**
- **Preguntas correctas e incorrectas**
- **Botones de acción**: Jugar de Nuevo / Menú Principal

### **Diseño Visual**
```mermaid
flowchart TB
    subgraph "🎉 Pantalla de Resultados"
        A["🏆 Emoji de Medalla (grande)"]
        B["📝 Nombre de Medalla"]
        C["💬 Mensaje Motivacional"]
        D["📊 Estadísticas Detalladas"]
        E["🔄 Botón: Jugar de Nuevo"]
        F["🏠 Botón: Menú Principal"]
        G["ℹ️ Sistema de Medallas (info)"]
    end
    
    A --> B --> C --> D --> E
    E --> F --> G
    
    style A fill:#fff2cc
    style D fill:#e1f5fe
    style E fill:#c8e6c9
    style F fill:#bbdefb
```

## 🔄 **Flujo del Fin del Juego**

```mermaid
sequenceDiagram
    participant User as 👤 Usuario
    participant Game as 🎮 Juego
    participant Calc as 📊 calculateMaxScore
    participant Medal as 🏅 getMedal
    participant Results as 🎉 ResultsScreen
    
    User->>Game: Responde última pregunta
    Game->>Game: handleAnswer() / nextStepInGame()
    Game->>Game: Detecta fin del juego
    Game->>Calc: calculateMaxScore()
    Calc->>Game: maxPossibleScore = 13
    Game->>Medal: getMedal(finalScore, 13)
    Medal->>Game: {medal, name, message}
    Game->>Results: setFinalResults() + setGameFinished(true)
    Results->>User: Muestra pantalla de resultados
    
    alt Usuario quiere jugar de nuevo
        User->>Game: Clic "Jugar de Nuevo"
        Game->>Game: startGameOrStudy('game')
    else Usuario va al menú
        User->>Game: Clic "Menú Principal"
        Game->>Game: setIsPlaying(false)
    end
```

## 📈 **Información Durante el Juego**

### **Cabecera Mejorada**
```javascript
{mode === 'game' && (
  <div style={{ marginBottom: '10px' }}>
    <h2>Puntuación: {score} / {maxPossibleScore}</h2>
    <div style={{ backgroundColor: '#e8f4f8', padding: '8px', borderRadius: '5px' }}>
      <strong>Progreso:</strong> {Math.round((score / maxPossibleScore) * 100)}% | 
      <strong> Preguntas restantes:</strong> {Math.max(0, maxPossibleScore - currentStep)}
    </div>
  </div>
)}
```

**Muestra:**
- Puntuación actual vs máxima posible
- Porcentaje de progreso en tiempo real
- Número de preguntas restantes

## 🎯 **Ejemplos de Resultados**

### **Ejemplo 1: Medalla de Oro**
- **Puntuación:** 13/13 (100%)
- **Medalla:** 🥇 Oro
- **Mensaje:** "¡Excelente! Dominas el algoritmo BFS"

### **Ejemplo 2: Medalla de Plata**
- **Puntuación:** 11/13 (85%)
- **Medalla:** 🥈 Plata
- **Mensaje:** "¡Muy bien! Buen conocimiento del BFS"

### **Ejemplo 3: Medalla de Bronce**
- **Puntuación:** 8/13 (62%)
- **Medalla:** 🥉 Bronce
- **Mensaje:** "¡Bien! Sigue practicando el BFS"

**¡El sistema de medallas motiva a los jugadores a mejorar su comprensión del algoritmo BFS!**