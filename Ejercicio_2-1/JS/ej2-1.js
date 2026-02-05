function MyFunction() {

    let num_pers = 7;
    let num_eur = 102;

    result = num_eur / num_pers;

    console.log("Cada persona tiene que pagar " + result.toFixed(2));
    document.getElementById("output").innerHTML = "Cada persona tiene que pagar " + result.toFixed(2);
}