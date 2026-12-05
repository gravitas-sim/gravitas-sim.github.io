// ¿Por qué hay anillos?, más a fondo (Prompt 204, segunda parte) - paso a paso con ../../why-rings.js.
export default {
  steps: {
    'saturn-ice-limit': {
      title: 'Hielo alrededor de Saturno',
      body: 'El límite sale de las dos densidades: d = 2,44 R (ρ<sub>planeta</sub> / ρ<sub>satélite</sub>)<sup>1/3</sup> para un cuerpo que puede deformarse. Saturno tiene un radio de 60 268 km y una densidad media de 687 kg/m&sup3;, y el hielo ronda los 900 kg/m&sup3;.',
      prompt:
        '¿Cuál es el límite de Roche fluido del hielo alrededor de Saturno, en miles de km?',
      hints: [
        '(687 / 900) a la un tercio es 0,914; multiplica por 2,44 y por 60 268 km.',
      ],
      worked:
        '2,44 × 60 268 × (687/900)^(1/3) = 2,44 × 60 268 × 0,9139 = 134 400 km: 134,4 miles de km. El borde exterior del anillo B está a 117 580 km, dentro de él.',
      feedback: {
        close:
          'Casi. La densidad del satélite va en el denominador, dentro de la raíz cúbica.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: los radios del paso están en kilómetros y esta respuesta, en miles de km.',
        off: '2,44 R (ρ del planeta / ρ del satélite)^(1/3).',
      },
    },
    'what-the-formula-assumes': {
      title: 'Qué supone la fórmula',
      body: 'El límite fluido, d = 2,44 R (&rho;<sub>planeta</sub> / &rho;<sub>satélite</sub>)<sup>1/3</sup>, tiene dos densidades y nada más: ni resistencia ni tamaño. Un montón suelto de roca, con huecos entre los trozos, lo mantienen unido solo su propia gravedad y el rozamiento entre sus trozos.',
      prompt:
        '¿Qué supone la fórmula sobre el satélite, y qué cambia un montón suelto de roca?',
      options: [
        'Una roca sólida de cualquier resistencia; un montón de roca cambia solo su densidad',
        'Un cuerpo uniforme que se deforma libremente y no tiene resistencia propia; un montón de roca tiene algo de resistencia por el rozamiento, así que se deshace entre los dos límites',
        'Un cuerpo uniforme unido como una pieza rígida; un montón de roca tiene huecos, así que se deshace en el límite rígido',
        'Un cuerpo cuyo tamaño importa más; un montón de roca es pequeño, así que se deshace más cerca del planeta',
      ],
      misconceptions: [
        {
          say: 'El límite fluido es el de un cuerpo sin ninguna resistencia. Una roca sólida, con resistencia, es el otro límite, el rígido.',
        },
        {
          say: 'El límite rígido es para un cuerpo sólido. El rozamiento da a un montón suelto algo de resistencia, pero mucha menos que a una roca sólida, y los huecos ya están contados en su densidad media.',
        },
        {
          say: 'El tamaño no está en la fórmula: solo están las dos densidades. Un montón pequeño y uno grande con la misma densidad media se deshacen a la misma distancia.',
        },
      ],
      hints: ['Mira qué hay en la fórmula y qué falta en ella.'],
      because:
        'La fórmula toma la densidad media, con los huecos contados, y trata al satélite como un cuerpo uniforme que se deforma libremente. Un montón suelto no es eso: el rozamiento entre sus trozos le da algo de resistencia, que un fluido no tiene, y mucha menos que una roca sólida. Así que se deshace entre el límite rígido y el fluido, y esos dos límites acotan la respuesta real de un cuerpo real.',
    },
    'mimas-3-to-1': {
      title: 'Las otras resonancias de Mimas',
      body: 'La resonancia p:q está en a<sub>m</sub> (q/p)<sup>2/3</sup>, con a<sub>m</sub> = 185 540 km para Mimas. La resonancia 3:1, donde una partícula da tres vueltas por cada órbita de Mimas, queda mucho más adentro.',
      prompt:
        '¿Dónde está la resonancia 3:1 de Mimas, en miles de km desde el centro de Saturno?',
      hints: ['(1/3) a las dos terceras es 0,4807.'],
      worked:
        '185 540 × (1/3)^(2/3) = 185 540 × 0,4807 = 89 200 km: 89,2 miles de km.',
      feedback: {
        close: 'Casi. El exponente es 2/3, y la razón es q/p = 1/3.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: es un poco menos de cien mil km.',
        off: 'a (q/p)^(2/3) con q = 1 y p = 3.',
      },
    },
    'why-two-limits': {
      rubric:
        'Crédito completo por decir que un cuerpo rígido resiste que lo desgarren y uno fluido no, así que el fluido se rompe más lejos; que el límite real de un cuerpo real queda entre los dos; y que el límite depende de las densidades y no del tamaño del satélite. Crédito parcial por una de las tres.',
      title: 'Dos límites para un par',
      body: 'Para Fobos y Marte el límite rígido es 5 466 km y el fluido 10 585 km: casi un factor de dos de diferencia (2,44 frente a 1,26). Fobos orbita a 9 376 km.',
      prompt:
        'En dos o tres frases: ¿por qué hay dos límites, y dónde queda el de una luna real?',
    },
  },
};
