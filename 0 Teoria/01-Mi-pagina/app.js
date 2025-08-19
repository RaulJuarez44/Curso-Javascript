const rutas = {
  '/': `
    <h2>Inicio</h2>
    <p>Esta página se hizo para mostrar los gustos personales en diferentes categorías como héroes, anime, caricaturas y deportes.</p>
  `,
  '/heroes': `
    <h2>Héroes de DC</h2>
    <ul>
      <li>Batman</li>
      <li>Superman</li>
      <li>Mujer Maravilla</li>
      <li>Flash</li>
      <li>Aquaman</li>
    </ul>
  `,
  '/anime': `
    <h2>Anime</h2>
    <p>Selecciona una opción en el submenú de "Anime".</p>
  `,
  '/anime/dragonball': `
    <h2>Dragon Ball</h2>
    <ul>
      <li>Goku</li>
      <li>Vegeta</li>
      <li>Gohan</li>
      <li>Piccolo</li>
      <li>Trunks</li>
    </ul>
  `,
  '/anime/pokemon': `
    <h2>Pokémon</h2>
    <ul>
      <li>Ash Ketchum</li>
      <li>Pikachu</li>
      <li>Misty</li>
      <li>Brock</li>
      <li>Charizard</li>
    </ul>
  `,
  '/anime/pecados': `
    <h2>7 Pecados Capitales</h2>
    <ul>
      <li>Meliodas</li>
      <li>Ban</li>
      <li>Diane</li>
      <li>King</li>
      <li>Escanor</li>
    </ul>
  `,
  '/caricatura': `
    <h2>Caricaturas Favoritas</h2>
    <ul>
      <li>Avatar: La leyenda de Aang</li>
      <li>Coraje, el perro cobarde</li>
      <li>Los chicos del barrio</li>
    </ul>
  `,
  '/deportes': `
    <h2>Deportes</h2>
    <ul>
      <li>Fútbol</li>
      <li>Lucha libre</li>
      <li>Ping-pong</li>
    </ul>
  `,
};

function cargarRuta() {
  const hash = window.location.hash.slice(1) || '/';
  const contenido = rutas[hash] || '<h2>Error 404</h2><p>Ruta no encontrada.</p>';
  document.getElementById('contenido').innerHTML = contenido;
}

window.addEventListener('hashchange', cargarRuta);
window.addEventListener('load', cargarRuta);
