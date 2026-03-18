function handleClick() {
    var name = prompt("What is your name ?");
    document.getElementById("name").innerHTML = "Hello " + name + " !";
}

function handleVariables() {
    let a = 20;
    var b = 30;
    const pi = 3.14;
    
    let nombre = "5" + 3;
    let x;
    var booleanValue = x === undefined;
    a = 40;
    b = 50;
    console.log(a);
    console.log(b);
    console.log(pi);
    let age = "Samir a " + b + " ans !";
    console.log(age);
    console.log(nombre);
    console.log(booleanValue);

    let email;
    
    console.log(age.charAt(age.length - 1));
    const nombreUtilisateur = prompt("Enter a number :");
    var random = Math.random() * 100;
    let randomNumber = Math.floor(random) ;
    console.log(random)
    console.log(randomNumber)
    console.log(Math.PI.toFixed(6));
    /**Je suis un commentaire
     * de bloc
     * 
     */

    // Je suis aussi un commentaire de ligne
    if(!!email) {
        console.log("The user entered an email : " + email);
    }


}

function handleOddEven() {
    let number = prompt("Enter a number :");
    if (number % 2 === 0) {
        alert("The number is even !");
    } else {
        alert("The number is odd !");
    }
}

function handleVariable(name) {
    alert("Hello " + name.toUpperCase() + " !");
}

function handleLoops() {
    let s1 = "It's a-me, Mario!";
    let s2= ""
    for (let i = 0; i < s1.length; i++) {
        s2 += s1[i] + s1[i];
    }
    console.log("For: "+ s2);

    let iWhile = 0
    s2= ""
    while(iWhile < s1.length) {
        s2 += s1[iWhile] + s1[iWhile];
        iWhile++;
    }
    console.log("While: "+ s2);

    let iDo=0;
    s2= ""
    do {
        s2 += s1[iDo] + s1[iDo];
        iDo++;
    } while(iDo < s1.length);
    console.log("Do-While: "+ s2);
}