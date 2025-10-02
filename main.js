// Numeri pari

let numPari = 2;

for (numPari = 2; numPari <= 20; numPari += 2){

    console.log(`Numero pari: ${numPari}`);
   
}


// Numeri dispari

let numDispari = 1;

let sommaDispari = 0;

let contaDispari = 0;


for (numDispari = 1; numDispari < 20 ; numDispari += 2) {

    console.log(`Numero dispari: ${numDispari}`);

    // sommo i numeri dispari
    sommaDispari += numDispari;

    // aumento il conteggio
    contaDispari ++;
        
}

// calcolo la media
let mediaDispari = sommaDispari / contaDispari;

console.log(`La media dei numeri dispari da 1 a 20 è: ${mediaDispari}`);
