import React, { useState, useRef, useEffect } from 'react';
import cytoscape from 'cytoscape';

const App = () => {
  const [mode, setMode] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [question, setQuestion] = useState(null);
  const [gameFinished, setGameFinished] = useState(false);
  const [finalResults, setFinalResults] = useState(null);
  const cyRef = useRef(null);
  const cyInstance = useRef(null);

  const graph = {
    'A': ['B', 'C'],
    'B': ['D', 'E'],
    'C': ['F'],
    'D': [],
    'E': [],
    'F': [],
  };

  const nodes = ['A', 'B', 'C', 'D', 'E', 'F'];

  // Predefined steps for this graph starting from 'A'
  const steps = [
    // Step 0: Initialization
    {
      queue: ['A'],
      visited: ['A'],
      current: null,
      highlight: [1, 2, 3, 4],
      type: 'init',
    },
    // Step 1: Enter while, dequeue A
    {
      queue: [],
      visited: ['A'],
      current: 'A',
      highlight: [5, 6],
      type: 'dequeue',
    },
    // Step 2: Process A, enqueue B and C
    {
      queue: ['B', 'C'],
      visited: ['A', 'B', 'C'],
      current: 'A',
      highlight: [8, 9, 10, 11, 12],
      type: 'enqueue',
    },
    // Step 3: Enter while, dequeue B
    {
      queue: ['C'],
      visited: ['A', 'B', 'C'],
      current: 'B',
      highlight: [5, 6],
      type: 'dequeue',
    },
    // Step 4: Process B, enqueue D and E
    {
      queue: ['C', 'D', 'E'],
      visited: ['A', 'B', 'C', 'D', 'E'],
      current: 'B',
      highlight: [8, 9, 10, 11, 12],
      type: 'enqueue',
    },
    // Step 5: Enter while, dequeue C
    {
      queue: ['D', 'E'],
      visited: ['A', 'B', 'C', 'D', 'E'],
      current: 'C',
      highlight: [5, 6],
      type: 'dequeue',
    },
    // Step 6: Process C, enqueue F
    {
      queue: ['D', 'E', 'F'],
      visited: ['A', 'B', 'C', 'D', 'E', 'F'],
      current: 'C',
      highlight: [8, 9, 10, 11, 12],
      type: 'enqueue',
    },
    // Step 7: Enter while, dequeue D
    {
      queue: ['E', 'F'],
      visited: ['A', 'B', 'C', 'D', 'E', 'F'],
      current: 'D',
      highlight: [5, 6],
      type: 'dequeue',
    },
    // Step 8: Process D, no enqueue
    {
      queue: ['E', 'F'],
      visited: ['A', 'B', 'C', 'D', 'E', 'F'],
      current: 'D',
      highlight: [8],
      type: 'enqueue', // empty loop
    },
    // Step 9: Enter while, dequeue E
    {
      queue: ['F'],
      visited: ['A', 'B', 'C', 'D', 'E', 'F'],
      current: 'E',
      highlight: [5, 6],
      type: 'dequeue',
    },
    // Step 10: Process E, no enqueue
    {
      queue: ['F'],
      visited: ['A', 'B', 'C', 'D', 'E', 'F'],
      current: 'E',
      highlight: [8],
      type: 'enqueue',
    },
    // Step 11: Enter while, dequeue F
    {
      queue: [],
      visited: ['A', 'B', 'C', 'D', 'E', 'F'],
      current: 'F',
      highlight: [5, 6],
      type: 'dequeue',
    },
    // Step 12: Process F, no enqueue
    {
      queue: [],
      visited: ['A', 'B', 'C', 'D', 'E', 'F'],
      current: 'F',
      highlight: [8],
      type: 'enqueue',
    },
    // End
    {
      end: true,
    },
  ];

  // Static graph elements for Cytoscape
  const elements = [
    // Nodes
    { data: { id: 'A' } },
    { data: { id: 'B' } },
    { data: { id: 'C' } },
    { data: { id: 'D' } },
    { data: { id: 'E' } },
    { data: { id: 'F' } },
    // Edges
    { data: { id: 'A-B', source: 'A', target: 'B' } },
    { data: { id: 'A-C', source: 'A', target: 'C' } },
    { data: { id: 'B-D', source: 'B', target: 'D' } },
    { data: { id: 'B-E', source: 'B', target: 'E' } },
    { data: { id: 'C-F', source: 'C', target: 'F' } },
  ];

  const style = [
    {
      selector: 'node',
      style: {
        'background-color': 'gray',
        'label': 'data(id)',
        'width': 40,
        'height': 40,
        'font-size': 16,
      },
    },
    {
      selector: 'edge',
      style: {
        'width': 2,
        'line-color': '#ccc',
        'target-arrow-shape': 'triangle',
        'curve-style': 'bezier',
      },
    },
  ];

  const layout = {
    name: 'preset', // Static positions for simplicity
    positions: {
      'A': { x: 0, y: 0 },
      'B': { x: -100, y: 100 },
      'C': { x: 100, y: 100 },
      'D': { x: -150, y: 200 },
      'E': { x: -50, y: 200 },
      'F': { x: 150, y: 200 },
    },
  };


  // Función para calcular puntuación máxima posible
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

  const maxPossibleScore = calculateMaxScore();

  // Función para obtener medalla según puntuación
  const getMedal = (score, maxScore) => {
    const percentage = (score / maxScore) * 100;
    
    if (percentage >= 90) {
      return { medal: '🥇', name: 'Oro', message: '¡Excelente! Dominas el algoritmo BFS' };
    } else if (percentage >= 75) {
      return { medal: '🥈', name: 'Plata', message: '¡Muy bien! Buen conocimiento del BFS' };
    } else if (percentage >= 60) {
      return { medal: '🥉', name: 'Bronce', message: '¡Bien! Sigue practicando el BFS' };
    } else if (percentage >= 40) {
      return { medal: '🏅', name: 'Participación', message: 'Continúa estudiando el algoritmo' };
    } else {
      return { medal: '📚', name: 'Estudiante', message: 'Te recomendamos revisar la teoría' };
    }
  };

  const pseudocode = [
    "BFS(G, start):",
    "  queue = []",
    "  visited = new Set()",
    "  queue.push(start)",
    "  visited.add(start)",
    "  while (queue.length > 0) {",
    "    current = queue.shift()",
    "    // process current",
    "    for (let neighbor of G[current]) {",
    "      if (!visited.has(neighbor)) {",
    "        visited.add(neighbor)",
    "        queue.push(neighbor)",
    "      }",
    "    }",
  ];

  
  useEffect(() => {
    if (cyRef.current && elements) {
      cyInstance.current = cytoscape({
        container: cyRef.current,
        elements,
        style,
        layout,
      });
    }

    return () => {
      if (cyInstance.current) {
        cyInstance.current.destroy();
        cyInstance.current = null;
      }
    };
  }, [elements, style, layout]);

  const updateGraph = (step) => {
    if (!cyInstance.current) return;

    // Reset all nodes to unvisited
    cyInstance.current.nodes().style('background-color', 'gray');

    // Mark visited nodes
    step.visited.forEach(nodeId => {
      const node = cyInstance.current.getElementById(nodeId);
      if (node.length) {
        node.style('background-color', 'green');
      }
    });

    // Highlight current node
    if (step.current) {
      const currentNode = cyInstance.current.getElementById(step.current);
      if (currentNode.length) {
        currentNode.style('background-color', 'red');
      }
    }

    // Optionally, highlight edges to enqueued nodes, but for simplicity, just nodes
  };

  const startGameOrStudy = (selectedMode) => {
    setMode(selectedMode);
    setCurrentStep(0);
    setScore(0);
    setIsPlaying(true);
    setQuestion(null);
    setGameFinished(false);
    setFinalResults(null);
    if (selectedMode === 'game') {
      // Preparar la primera pregunta después de un breve delay para que se renderice el componente
      setTimeout(() => {
        prepareQuestion(0);
      }, 100);
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setQuestion(null);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setQuestion(null);
    }
  };

  const prepareQuestion = (stepIndex) => {
    const step = steps[stepIndex];
    
    // Generar preguntas para diferentes tipos de pasos
    if (step.type === 'enqueue' && step.queue.length > 0) {
      // Pregunta: ¿Cuál será el próximo nodo a procesar?
      const correct = step.queue[0]; // Next to dequeue
      const questionText = "¿Cuál será el próximo nodo a procesar de la cola?";
      generateQuestionOptions(correct, questionText);
      
    } else if (step.type === 'dequeue' && step.current) {
      // Pregunta: ¿Qué nodo se está procesando actualmente?
      const correct = step.current;
      const questionText = "¿Qué nodo se está procesando en este paso?";
      generateQuestionOptions(correct, questionText);
      
    } else if (step.type === 'init') {
      // Pregunta: ¿Con qué nodo comienza el algoritmo BFS?
      const correct = 'A'; // Siempre empieza con A en este grafo
      const questionText = "¿Con qué nodo comienza el algoritmo BFS?";
      generateQuestionOptions(correct, questionText);
      
    } else {
      // Si no hay pregunta apropiada, no generar pregunta
      setQuestion(null);
    }
  };

  const generateQuestionOptions = (correct, questionText) => {
    let options = [correct];
    const wrongCandidates = nodes.filter(n => n !== correct);
    
    // Seleccionar 2 opciones incorrectas
    for (let i = 0; i < 2 && wrongCandidates.length > 0; i++) {
      const randomWrong = wrongCandidates[Math.floor(Math.random() * wrongCandidates.length)];
      options.push(randomWrong);
      const idx = wrongCandidates.indexOf(randomWrong);
      wrongCandidates.splice(idx, 1);
    }
    
    // Mezclar opciones aleatoriamente
    options = options.sort(() => Math.random() - 0.5);
    setQuestion({ correct, options, text: questionText });
  };

  const handleAnswer = (answer) => {
    const newScore = answer === question.correct ? score + 1 : score - 1;
    setScore(newScore);
    setQuestion(null);
    
    // Avanzar al siguiente paso
    if (currentStep + 1 < steps.length) {
      setCurrentStep(currentStep + 1);
      // Preparar la siguiente pregunta después de un breve delay para mostrar el resultado
      setTimeout(() => {
        if (currentStep + 1 < steps.length - 1) {
          prepareQuestion(currentStep + 1);
        } else {
          // Fin del juego - mostrar resultados
          finishGame(newScore);
        }
      }, 500);
    } else {
      // Fin del juego - mostrar resultados
      finishGame(newScore);
    }
  };

  const finishGame = (finalScore) => {
    const medal = getMedal(finalScore, maxPossibleScore);
    setFinalResults({
      score: finalScore,
      maxScore: maxPossibleScore,
      percentage: Math.round((finalScore / maxPossibleScore) * 100),
      medal: medal
    });
    setGameFinished(true);
  };

  const nextStepInGame = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setQuestion(null);
      // Preparar pregunta para el nuevo paso
      if (currentStep + 1 < steps.length - 1) {
        prepareQuestion(currentStep + 1);
      } else {
        // Fin del juego - mostrar resultados
        finishGame(score);
      }
    }
  };

  const renderPseudocode = (highlight) => {
    return (
      <pre style={{ textAlign: 'left', backgroundColor: '#f4f4f4', padding: '10px', borderRadius: '4px' }}>
        {pseudocode.map((line, index) => (
          <span
            key={index}
            style={{
              display: 'block',
              backgroundColor: highlight.includes(index) ? 'yellow' : 'transparent',
              padding: '2px 0',
            }}
          >
            {line}
          </span>
        ))}
      </pre>
    );
  };

  const renderState = (step) => {
    if (step.end) {
      return <p>Algoritmo completado.</p>;
    }
    return (
      <div style={{ margin: '10px 0' }}>
        <p><strong>Queue:</strong> {step.queue.join(', ')}</p>
        <p><strong>Visited:</strong> {step.visited.join(', ')}</p>
        <p><strong>Current:</strong> {step.current || 'None'}</p>
      </div>
    );
  };

  useEffect(() => {
    const step = steps[currentStep];
    if (step && !step.end) {
      updateGraph(step);
    }
  }, [currentStep]);

  if (!isPlaying) {
    return (
      <div style={{ padding: '20px' }}>
        <h1>Juego de BFS en Grafos con Visualización</h1>
        <button onClick={() => startGameOrStudy('study')} style={{ margin: '10px', padding: '10px' }}>Modo Estudio</button>
        <button onClick={() => startGameOrStudy('game')} style={{ margin: '10px', padding: '10px' }}>Modo Juego</button>
      </div>
    );
  }

  // Pantalla de resultados finales
  if (gameFinished && finalResults) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>🎉 ¡Juego Completado! 🎉</h1>
        
        <div style={{ 
          backgroundColor: '#f0f8ff', 
          border: '2px solid #4682b4', 
          borderRadius: '10px', 
          padding: '30px', 
          margin: '20px auto', 
          maxWidth: '500px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>
            {finalResults.medal.medal}
          </div>
          
          <h2 style={{ color: '#2c3e50', marginBottom: '10px' }}>
            Medalla {finalResults.medal.name}
          </h2>
          
          <p style={{ fontSize: '1.2rem', color: '#34495e', marginBottom: '20px' }}>
            {finalResults.medal.message}
          </p>
          
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
            <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>📊 Resultados</h3>
            <p><strong>Puntuación:</strong> {finalResults.score} / {finalResults.maxScore}</p>
            <p><strong>Porcentaje:</strong> {finalResults.percentage}%</p>
            <p><strong>Preguntas respondidas:</strong> {Math.max(0, finalResults.score)} correctas</p>
            <p><strong>Preguntas incorrectas:</strong> {finalResults.maxScore - Math.max(0, finalResults.score)}</p>
          </div>
          
          <div style={{ marginTop: '20px' }}>
            <button 
              onClick={() => startGameOrStudy('game')} 
              style={{ 
                margin: '5px', 
                padding: '10px 20px', 
                backgroundColor: '#27ae60', 
                color: 'white', 
                border: 'none', 
                borderRadius: '5px',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              🔄 Jugar de Nuevo
            </button>
            <button 
              onClick={() => { setIsPlaying(false); setMode(null); setGameFinished(false); }} 
              style={{ 
                margin: '5px', 
                padding: '10px 20px', 
                backgroundColor: '#3498db', 
                color: 'white', 
                border: 'none', 
                borderRadius: '5px',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              🏠 Menú Principal
            </button>
          </div>
        </div>
        
        <div style={{ marginTop: '20px', fontSize: '14px', color: '#7f8c8d' }}>
          <p><strong>Sistema de Medallas:</strong></p>
          <p>🥇 Oro: 90-100% | 🥈 Plata: 75-89% | 🥉 Bronce: 60-74% | 🏅 Participación: 40-59% | 📚 Estudiante: 0-39%</p>
        </div>
      </div>
    );
  }

  const step = steps[currentStep];

  return (
    <div style={{ padding: '20px' }}>
      <h1>{mode === 'study' ? 'Modo Estudio' : 'Modo Juego'}</h1>
      {mode === 'game' && (
        <div style={{ marginBottom: '10px' }}>
          <h2>Puntuación: {score} / {maxPossibleScore}</h2>
          <div style={{ backgroundColor: '#e8f4f8', padding: '8px', borderRadius: '5px', fontSize: '14px' }}>
            <strong>Progreso:</strong> {Math.round((score / maxPossibleScore) * 100)}% | 
            <strong> Preguntas restantes:</strong> {Math.max(0, maxPossibleScore - currentStep)}
          </div>
        </div>
      )}
      <div style={{ display: 'flex', gap: '20px' }}>
        <div ref={cyRef} style={{ width: '400px', height: '300px', border: '1px solid #ccc' }} />
        <div>
          {renderState(step)}
          {renderPseudocode(step.highlight || [])}
        </div>
      </div>
      {question && mode === 'game' ? (
        <div>
          <p><strong>{question.text || "¿Cuál es el siguiente nodo a procesar?"}</strong></p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {question.options.map((opt) => (
              <button key={opt} onClick={() => handleAnswer(opt)} style={{ padding: '5px 10px' }}>
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ marginTop: '20px' }}>
          {currentStep > 0 && <button onClick={prevStep} style={{ margin: '5px', padding: '5px 10px' }}>Anterior</button>}
          {!step.end && mode === 'study' && <button onClick={nextStep} style={{ margin: '5px', padding: '5px 10px' }}>Siguiente</button>}
          {!step.end && mode === 'game' && !question && <button onClick={nextStepInGame} style={{ margin: '5px', padding: '5px 10px' }}>Siguiente</button>}
          {mode === 'study' && <button onClick={() => setCurrentStep(0)} style={{ margin: '5px', padding: '5px 10px' }}>Reiniciar</button>}
          {mode === 'game' && <button onClick={() => setCurrentStep(0)} style={{ margin: '5px', padding: '5px 10px' }}>Reiniciar Juego</button>}
        </div>
      )}
      {step.end && <p style={{ color: 'green' }}>Fin del algoritmo.</p>}
      <button onClick={() => { setIsPlaying(false); setMode(null); }} style={{ marginTop: '10px', padding: '10px' }}>Volver al Menú</button>
    </div>
  );
};

export default App;