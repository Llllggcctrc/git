// Exercício 7 
console.log("Exercício 7 ");

let inicio = 3;   
let fim = 10;    
let incremento = 2; 

if (inicio <= fim) {
  for (let i = inicio; i <= fim; i += incremento) {
   console.log(i + " ");
  }
} else {
  for (let i = inicio; i >= fim; i -= incremento) {
   console.log(i + " ");
  }
}

console.log("FIM");
