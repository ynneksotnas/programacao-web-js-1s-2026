function verificarNumeroPrimo(n) {

    if (n <= 1) {
        console.log(false);
        return false;
    }

    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            console.log(false);
            return false;
        }
    }

    console.log(true);
    return true;
}

verificarNumeroPrimo(0);
verificarNumeroPrimo(1); 
verificarNumeroPrimo(2); 
verificarNumeroPrimo(3); 
verificarNumeroPrimo(7); 
verificarNumeroPrimo(83); 
verificarNumeroPrimo(100); 
verificarNumeroPrimo(991); 
verificarNumeroPrimo(104729); 
verificarNumeroPrimo(14348907); 