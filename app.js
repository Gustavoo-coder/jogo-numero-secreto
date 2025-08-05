alert("Boas-vindas ao jogo do Número Secreto");
let numero_maximo=1000;
let numero_secreto = parseInt(Math.random() * numero_maximo + 1);
console.log(numero_secreto);
let chute;
let tentativas = 1;


// enquanto =(while) o chute não for igual ao numero secreto
while( chute != numero_secreto){
        chute = prompt(`Escolha um numero entre 1 e ${numero_maximo}`);
        
        if(chute == numero_secreto){ // Inicio
            break;
    } else{
        if(chute >numero_secreto){
            alert(`O numero secreto é menor que ${chute}`);
        } else{
            alert(`O numero secreto é maior que ${chute}`);
        }   
        // tentativas = tentativas +1
    }
    tentativas++;
}

// operador ternário
    let palavra_tentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
    alert(`Parabéns!! Você descobriu o ${numero_secreto} com ${tentativas} ${palavra_tentativas}`);