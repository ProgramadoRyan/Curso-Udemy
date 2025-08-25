//const val = 5;

//if(val < 15){
//    console.log("È Maior")
//} else{
//    console.log("Ñ é maior")
//}
// var nome = "pedro";
// var nome  = "lucas";
// var nome = "joão";

// if(nome ===  "lucas"){
//    console.log('Boa noite, Lucas')
// }

//               testando if
// if (nome ===  "pedro"){
//    console.log('Boa noite, Lucas');
// } else if (nome ===  "joão"){
//    console.log('Boa noite, joão');
// } else{
//    console.log("Não encontrado");
// }

//         Testando For         

//for (let p = 20; p > 2; p-- ){
//   console.log(`Valor é: ${p}`); // o USo (``) é obrigatorio caso queira exibir 
//}

//for (let vap = 1; vap <= 99; vap++){
//    console.log(`Ainda não chegou ao último ${vap}`)
//    if(vap === 99){
//        console.log("Chegou ao ultimo (100)!")
//        break;
//    }
//}

let NumeroPensado = Math.floor(Math.random() * 100); 
console.log(NumeroPensado);
let tentativa = 1; 

function tentar(){

    let chute = document.querySelector("#palpite").value;

    chute = Number(chute);

    if (chute == NumeroPensado) {
        document.getElementById("mensagem").textContent = "Achertoou Crleo !!";
    } else{
        document.getElementById("mensagem").textContent = "ERrou, pena ";
        tentativa++; 
    }

    if (tentativa > 3){
        document.getElementById("mensagem").textContent = "Mensagem exedeu o limite " + NumeroPensado + " Era o correto";
    }

}