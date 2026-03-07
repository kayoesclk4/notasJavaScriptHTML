//dados dos alunos
const instituicao = {
  alunos: [
    { nome: "Ana",          notas: [7.5, 8.0, 6.8, 9.0] },
    { nome: "Bruno",        notas: [5.5, 4.0, 6.2, 5.8] },
    { nome: "Carolina",     notas: [8.5, 9.2, 8.8, 9.5] },
    { nome: "Daniel",       notas: [6.0, 7.0, 6.5, 7.2] },
    { nome: "Eduarda",      notas: [9.0, 9.5, 10.0, 8.8] },
    { nome: "Felipe",       notas: [4.5, 3.8, 5.0, 4.2] },
    { nome: "Gabriela",     notas: [7.8, 8.1, 7.4, 8.3] }
  ]
};
// funcao que é chamada ao clicar no botao "consultar" e que faz a busca do aluno insrido no input e faz a media das notas
function consultarAluno() {
  const input = document.getElementById("nomeAluno");
  const nomeDigitado = input.value.trim();
  const resultado = document.getElementById("resultado");

  // Limpa resultado anterior
  resultado.className = "";
  resultado.innerHTML = "";

  if (!nomeDigitado) {
    mostrarMensagem(resultado, "Digite o nome do aluno.", "nao-encontrado");
    return;
  }

  // .find() percorre a lista. 'a' representa cada aluno.
  // .toLowerCase() padroniza tudo em minúsculo para a busca não falhar com "ana" vs "Ana"
  // .includes() permite busca parcial (ex: digitar "Caro" e achar "Carolina")
  const aluno = instituicao.alunos.find(a =>
    a.nome.toLowerCase().includes(nomeDigitado.toLowerCase())
  );

  if (!aluno) {
    mostrarMensagem(resultado, `Aluno <strong>"${nomeDigitado}"</strong> não encontrado.`, "nao-encontrado");
    return;
  }

  // Calcula média
  // .reduce() soma todos os números da array de notas
  const soma = aluno.notas.reduce((total, nota) => total + nota, 0);
  const media = soma / aluno.notas.length;
  const mediaFormatada = media.toFixed(1);

  const aprovado = media >= 7;
  const situacao = aprovado ? "Aprovado" : "Em Recuperação";
  const classe = aprovado ? "aprovado" : "recuperacao";

  // Monta o resultado
  // Template Strings (usando `): permite injetar variáveis direto no HTML com ${} 
  resultado.innerHTML = `
    <strong>Aluno:</strong> ${aluno.nome}<br>
    <div class="media">${mediaFormatada}</div>
    <strong>Situação:</strong> ${situacao}
  `;

  resultado.className = classe;
}

function mostrarMensagem(elemento, texto, classe) {
  elemento.innerHTML = texto;
  elemento.className = classe;
}

// Permitir busca com tecla Enter
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("nomeAluno").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      consultarAluno();
    }
  });
});