const readline = require("readline");

const palavrasReservadas = /^(int|double|char|float|if|while|for)$/;
const identificador = /^[A-Z][a-zA-Z]*$/;
const numero = /^\d+(,\d+)?$/;
const operador = /^(=|\+|-|\*|\/|<|>|<=|>=|==|!=)$/;
const pontuacao = /^(;|,|\(|\)|\{|\})$/;

const regexTokens =
  /<=|>=|==|!=|[=+\-*/<>;(),{}]|\d+(?:,\d+)?|[A-Za-z]+/g;

const tabelaSimbolos = [];
const mapaSimbolos = new Map();
const listaTokens = [];

function classificarToken(token) {
  if (palavrasReservadas.test(token)) return "reservada";
  if (identificador.test(token)) return "identificador";
  if (numero.test(token)) return "numero";
  if (operador.test(token)) return "operador";
  if (pontuacao.test(token)) return "pontuacao";
  return null;
}

function adicionarNaTabela(valor, tipo) {
  const chave = `${tipo}:${valor}`;

  if (mapaSimbolos.has(chave)) {
    return mapaSimbolos.get(chave);
  }

  const entrada = tabelaSimbolos.length + 1;
  tabelaSimbolos.push({ entrada, valor, tipo });
  mapaSimbolos.set(chave, entrada);

  return entrada;
}

function processarLinha(linha) {
  const semComentario = linha.replace(/#.*$/, "");

  const encontrados = semComentario.match(regexTokens);
  if (!encontrados) return;

  for (const token of encontrados) {
    const tipo = classificarToken(token);

    if (tipo) {
      const entrada = adicionarNaTabela(token, tipo);
      listaTokens.push({ tipo, entrada });
    }
  }
}

function imprimirTabela() {
  console.log("\nTabela de símbolos:");
  console.log("Entrada | Valor     | Tipo");
  console.log("---------------------------");

  tabelaSimbolos.forEach((s) => {
    console.log(
      `${String(s.entrada).padEnd(7)} | ${s.valor.padEnd(9)} | ${s.tipo}`
    );
  });
}

function imprimirTokens() {
  console.log("\nLista de tokens:");
  listaTokens.forEach((t) => {
    console.log(`<${t.tipo}, ${t.entrada}>`);
  });
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const linhas = [];

console.log("Digite o código (Ctrl+D para finalizar):\n");

rl.on("line", (linha) => {
  linhas.push(linha);
});

rl.on("close", () => {
  linhas.forEach(processarLinha);

  imprimirTabela();
  imprimirTokens();
});