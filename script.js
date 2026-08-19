function calcular_imc() {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    let imc = (peso / altura**2).toFixed("1")

    let resultado = document.getElementById("resultado")
    
    if (imc >= 40) {
        resultado.textContent = `Seu IMC é de ${imc} e voce esta classficado como obeso de classe 3 (morbido)`
    } else if (imc >= 35 && imc < 40) {
        resultado.textContent = `Seu IMC é de ${imc} e voce esta classificado como obeso de classe 2`
    } else if (imc >= 30 && imc < 35) {
        resultado.textContent = `Seu IMC é de ${imc} e voce esta classificado como obeso de classe 1`
    } else if (imc >= 25 && imc < 30) {
        resultado.textContent = `Seu IMC é de ${imc} e voce esta classificado como acima do pesso`
    } else if (imc >= 18.5 && imc < 25) {
        resultado.textContent = `Seu IMC é de ${imc} e voce esta classificado como peso ideal`
    } else if (imc < 18.5) {
        resultado.textContent = `Seu IMC é de ${imc} e voce esta classificado como abaixo do peso`
    }

}
