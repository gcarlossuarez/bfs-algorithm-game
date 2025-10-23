# 📊 Control de Estados del Juego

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

**Este diagrama muestra todos los estados posibles del juego y cómo navegar entre ellos.**