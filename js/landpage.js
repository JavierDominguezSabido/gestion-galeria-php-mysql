import { renderUltimasObras } from './ultimas_obras.js';
import { renderHero } from './hero.js';

const landpage = (container) => {
  container.innerHTML = '';
  const main = document.createElement('main');
  main.id = 'contenido-principal';
  container.appendChild(main);

  renderHero(main);
  renderUltimasObras(main);
};

export default landpage;

