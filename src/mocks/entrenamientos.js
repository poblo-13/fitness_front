
export const entrenamientos = [
    {
        id: 'cardio-inicial',
        titulo: 'Cardio inicial',
        duracion: 30,
        categoria: 'Cardio',
        calorias: 220,
        ejercicios: [
            { nombre: 'Jumping jacks', series: 3, repeticiones: 20 },
            { nombre: 'Sentadillas', series: 3, repeticiones: 15 },
            { nombre: 'Mountain climbers', series: 3, repeticiones: 20 },
        ],
    },
    {
        id: 'fuerza-superior',
        titulo: 'Fuerza de tren superior',
        duracion: 45,
        categoria: 'Fuerza',
        calorias: 320,
        ejercicios: [
            { nombre: 'Flexiones', series: 3, repeticiones: 12 },
            { nombre: 'Remo con mancuernas', series: 3, repeticiones: 12 },
            { nombre: 'Press de hombros', series: 3, repeticiones: 10 },
        ],
    },
    {
        id: 'flexibilidad',
        titulo: 'Movilidad y flexibilidad',
        duracion: 20,
        categoria: 'Flexibilidad',
        calorias: 90,
        ejercicios: [
            { nombre: 'Estiramiento de cuádriceps', series: 2, repeticiones: 10 },
            { nombre: 'Movilidad de hombros', series: 2, repeticiones: 12 },
            { nombre: 'Estiramiento de espalda', series: 2, repeticiones: 10 },
        ],
    },
    {
        id: 'cardio-intenso',
        titulo: 'Cardio de alta intensidad',
        duracion: 40,
        categoria: 'Cardio',
        calorias: 380,
        ejercicios: [
            { nombre: 'Burpees', series: 4, repeticiones: 10 },
            { nombre: 'Rodillas altas', series: 4, repeticiones: 20 },
            { nombre: 'Zancadas', series: 4, repeticiones: 12 },
        ],
    },
]
