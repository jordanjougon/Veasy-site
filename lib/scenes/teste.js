// « Puis-je partir ? » : cinq réponses, et l'avion du globe avance à chacune.
import { borne, preencher, um } from './outils';

export function montarTeste({ t: textos, globo, estado, guardar, carimboSvg, ouvir, sobre, sinal }) {
  const t = textos.teste, teste = um('#teste');
  const idadeServe = () => estado.idade >= 18 && estado.idade <= 30;
  const passou = () => idadeServe() && estado.respostas.length === 4 && estado.respostas.every(Boolean);

  function pintar(focar) {
    const n = estado.passo;
    const topo = `<div class="teste-topo">${n ? `<button class="teste-voltar" type="button" id="teste-voltar">${t.voltar}</button>` : ''}<progress max="5" value="${n}" aria-label="${t.avanco}"></progress><span>${preencher(t.conta, { n: Math.min(n + 1, 5) })}</span></div>`;
    if (n === 0) teste.innerHTML = `${topo}<div class="entra"><h3 tabindex="-1">${t.idade}</h3><p>${t.idadeAjuda}</p>
      <div class="idade"><button type="button" data-ano="-1" aria-label="${t.menos}">−</button><output for="idade" id="idade-valor">${estado.idade}</output><button type="button" data-ano="1" aria-label="${t.mais}">+</button></div>
      <input type="range" id="idade" min="16" max="40" value="${estado.idade}" aria-label="${t.idadeAria}"></div><div class="teste-acao"><button class="botao so" type="button" id="teste-seguir">${t.continuar}</button></div>`;
    else if (n < 5) {
      const [pergunta, ajuda] = t.perguntas[n - 1], antes = estado.respostas[n - 1];
      teste.innerHTML = `${topo}<div class="entra"><h3 tabindex="-1">${pergunta}</h3><p>${ajuda}</p></div><div class="teste-acao"><button class="sim-nao" type="button" data-resposta="1" aria-pressed="${antes === true}">${t.sim}</button><button class="sim-nao" type="button" data-resposta="" aria-pressed="${antes === false}">${t.nao}</button></div>`;
    } else if (passou()) teste.innerHTML = `<div class="entra veredito"><span class="veredito-carimbo">${carimboSvg({ n: 8, nome: t.carimbo, motif: 'monde' })}</span><h3 tabindex="-1">${t.passouTitulo}</h3><p>${t.passouTexto}</p><p class="aviso">${t.passouAviso}</p></div>
      <div class="teste-acao"><a class="botao so" href="#documentos">${t.passouBotao}</a><button class="botao contorno so" type="button" id="teste-refazer">${t.refazer}</button></div>`;
    else {
      const motivos = [!idadeServe() && (estado.idade < 18 ? t.jovem : t.velho), ...t.perguntas.map(([, , nao], i) => !estado.respostas[i] && nao)].filter(Boolean);
      teste.innerHTML = `<div class="entra"><h3 tabindex="-1">${t.naoTitulo}</h3><ul class="motivos">${motivos.map(m => `<li>${m}</li>`).join('')}</ul><p class="aviso">${t.naoAvisoAntes}<a href="https://france-visas.gouv.fr" target="_blank" rel="noopener">France-Visas</a>.</p></div>
        <div class="teste-acao"><button class="botao so" type="button" id="teste-refazer">${t.refazer}</button></div>`;
    }
    globo.ir(n < 5 ? n * 0.17 : passou() ? 1 : 0.8, n === 5 && passou());
    if (focar) um('h3', teste).focus({ preventScroll: true });
  }
  const irPasso = n => {
    if (sinal.aborted) return;
    estado.passo = borne(n, 0, 5); guardar(); pintar(true);
  };
  const mudarIdade = v => { estado.idade = borne(v, 16, 40); um('#idade').value = estado.idade; um('#idade-valor').textContent = estado.idade; guardar(); };

  ouvir(teste, 'input', e => { if (e.target.id === 'idade') mudarIdade(+e.target.value); });
  ouvir(teste, 'click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.ano) return mudarIdade(estado.idade + +b.dataset.ano);
    if (b.id === 'teste-seguir') return irPasso(1);
    if (b.id === 'teste-voltar') return irPasso(estado.passo - 1);
    if (b.id === 'teste-refazer') { estado.respostas = []; return irPasso(0); }
    if ('resposta' in b.dataset) {
      estado.respostas[estado.passo - 1] = !!b.dataset.resposta;
      b.setAttribute('aria-pressed', 'true');
      const proximo = estado.passo + 1;
      setTimeout(() => irPasso(proximo), sobre.matches ? 0 : 160);
    }
  });
  pintar();
}
