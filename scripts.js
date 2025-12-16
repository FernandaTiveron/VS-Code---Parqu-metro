class Parquimetro {
constructor(valorInserido) {
this.valor = valorInserido;
}


calcularTempo() {
if (this.valor < 1) {
return { mensagem: 'Valor insuficiente.', tempo: 0, troco: 0 };
}


if (this.valor >= 1 && this.valor < 3) {
return { mensagem: 'Tempo: 30 minutos', tempo: 30, troco: this.valor - 1 };
}


if (this.valor >= 3 && this.valor < 5) {
return { mensagem: 'Tempo: 60 minutos', tempo: 60, troco: this.valor - 3 };
}


return { mensagem: 'Tempo: 120 minutos', tempo: 120, troco: this.valor - 5 };
}
}


const inputValor = document.getElementById('valor');
const btnCalcular = document.getElementById('botaoCalcular');
const resultado = document.getElementById('resultado');


botaoCalcular.addEventListener('click', () => {
const valor = parseFloat(inputValor.value);


if (isNaN(valor)) {
resultado.textContent = 'Digite um valor válido.';
return;
}


const parquimetro = new Parquimetro(valor);
const dados = parquimetro.calcularTempo();


if (dados.tempo === 0) {
resultado.textContent = dados.mensagem;
} else {
resultado.textContent = `${dados.mensagem} | Troco: R$ ${dados.troco.toFixed(2)}`;
}
});