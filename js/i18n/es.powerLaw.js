// =============================================================================
// Las palabras de los instrumentos de gravedad de potencia, en español
// -----------------------------------------------------------------------------
// Las registra js/powerLawLab.js al cargar la familia. Ids plW.*; las mismas
// claves están en en.powerLaw.js. Los nombres de las filas son los que usa la
// lección en español (power-law-gravity). Los números conservan las cifras que
// imprime el laboratorio (toFixed): el catálogo lleva las palabras alrededor.
// =============================================================================

export const ES_POWERLAW = {
  // Los cuatro instrumentos
  'plW.precession.title': '¿Se cierra la elipse?',
  'plW.precession.note':
    'Un planeta en una órbita de poca excentricidad, lanzado siempre desde el mismo lugar. El radio de referencia es {r0}, y en ese radio la atracción es exactamente newtoniana sea cual sea n: mover n cambia la forma del campo, no su intensidad.',
  'plW.refinement.title': '¿El giro es real, o es del ordenador?',
  'plW.refinement.note':
    'La misma órbita, integrada cuatro veces con cuatro pasos temporales distintos. El error de integración depende del paso temporal. Una propiedad de la ley de fuerza no.',
  'plW.kepler.title': 'Cómo depende el periodo de la distancia',
  'plW.kepler.note':
    'Seis órbitas circulares, cada una lanzada con la velocidad circular correcta para la ley que está activada, y no con la newtoniana, que no daría un círculo. Sus periodos se cronometran, no se calculan.',
  'plW.conservation.title': 'Lo que no ha cambiado',
  'plW.conservation.note':
    'Tres masas desiguales, todas libres de moverse, bajo la ley que se elija. Dos de estos números no dependen de n, y ese es el resultado.',
  // El control del exponente y sus ajustes
  'plW.control.n': 'Exponente n de la ley de fuerza',
  'plW.preset.newton': 'Newton. El control: una elipse cerrada que no gira.',
  'plW.preset.shallow':
    'Menos empinada que la de Newton. La órbita gira hacia atrás.',
  'plW.preset.near':
    'Un dos y medio por ciento más empinada que la de Newton, y ya se nota.',
  'plW.preset.steeper':
    'Más empinada. La elipse gira unos cuarenta grados en cada vuelta.',
  'plW.preset.steep': 'Tan empinada que la órbita nunca parece cerrarse.',
  // El radio de referencia, como frase
  'plW.r0.text': '{au} AU ({sim} unidades de longitud de la simulación)',
  // Las filas
  'plW.row.n': 'Exponente n de la ley de fuerza',
  'plW.row.r0': 'Radio de referencia r₀',
  'plW.row.pull': 'En r₀ la atracción es',
  'plW.value.pull': 'exactamente newtoniana, para todo n',
  'plW.row.precession': 'Precesión medida',
  'plW.unit.perPeriod': '° por periodo radial',
  'plW.value.missing':
    'no medida: muy pocas pasadas por el periapsis en esta ejecución',
  'plW.value.notMeasured': 'no medida',
  'plW.row.estimate': 'Estimación para órbita casi circular (aproximación)',
  'plW.row.diff': 'Medición menos estimación',
  'plW.value.share': '{pct} % de ella',
  'plW.row.ecc': 'Excentricidad de la órbita',
  'plW.value.ecc': '{e}: la estimación solo es exacta para un círculo',
  'plW.row.slope': 'Pendiente medida de log P frente a log r',
  'plW.row.expected': 'Pendiente prevista (n+1)/2',
  'plW.row.residual': 'Peor residuo del ajuste',
  'plW.row.orbit': '  órbita a {r} AU',
  'plW.value.period': 'periodo {p} segundos de simulación',
  'plW.row.momentum': 'Desviación del momento lineal',
  'plW.value.ofTotal': '{v} del |p| total',
  'plW.row.angular': 'Desviación del momento angular',
  'plW.value.relative': '{v} relativa',
  'plW.row.energy': 'Desviación de la energía, con el potencial correcto',
  'plW.row.energyFrom': 'La energía se calcula a partir de',
  'plW.value.energyFrom': 'Φ(r) = −GM r₀^(n−2) / ((n−1) r^(n−1)), y no −GM/r',
  'plW.row.timestep': '  paso temporal {dt}',
  'plW.row.spread': 'Dispersión entre los cuatro',
  // Los dibujos y sus tablas
  'plW.canvas.precessionNone': 'precesión no medida',
  'plW.canvas.perPeriod': '{deg}° por periodo radial',
  'plW.canvas.noPrecession': 'sin precesión medida con este exponente',
  'plW.canvas.noOrbits': 'ninguna órbita completada con este exponente',
  'plW.canvas.slopeNone': 'pendiente no medida',
  'plW.canvas.slope': 'pendiente {slope}',
  'plW.canvas.roundoff': 'redondeo',
  'plW.bar.momentum': 'momento lineal',
  'plW.bar.angular': 'momento angular',
  'plW.bar.energy': 'energía',
  'plW.table.refinement.caption': 'Exponente n de la ley de fuerza = {n}',
  'plW.table.refinement.dt': 'Paso temporal dt',
  'plW.table.refinement.deg': 'Precesión medida (°)',
  'plW.table.conservation.caption': 'Barras de arriba abajo: {list}',
  'plW.table.conservation.bar': 'Barra, de arriba abajo',
  'plW.table.conservation.drift': 'Desviación',
};
