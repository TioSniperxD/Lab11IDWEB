/*Ejericicio 3:
Calcular promedio con validación. Pide 5 notas y calcula el promedio, asegurándote de que estén entre 0 y 20 */
function promedio(){
    let suma = 0;
    let contador = 0;
    while(contador < 5){
        let nota = parseFloat(prompt("Ingrese la nota " + (contador + 1) + " (entre 0 y 20):"));
        if(nota >= 0 && nota <= 20){
            suma += nota;
            contador++;
        }else{
            alert("Nota inválida. Intente nuevamente.");
        }
    }
    let promedio = suma / contador;
    alert("El promedio es: " + promedio);
}

/*Ejericicio 4:
Solicita edad y muestra: 
“Niño” si < 12 
“Adolescente” si entre 12 y 17 
“Adulto” si entre 18 y 59 
“Adulto mayor” si ≥ 60 
*/
function clasificarEdad(){
    let edad = parseInt(prompt("Ingrese su edad:"));
    if (isNaN(edad)||edad<0){
        alert("Edad inválida. Intente nuevamente.");
    }
    else if(edad <12){
        alert("Niño");
    }else if (edad <=17){
        alert("Adolescente");
    }else if (edad <=59){
        alert("Adulto");
    }else{
        alert("Adulto mayor");
    }
}

/*Ejericicio 5:
Contador de números pares e impares. Pide 10 números y muestra cuántos fueron pares y cuántos impares*/
function contarParesImpares(){
    let pares =0;
    let impares =0;
    for(let i=0;i<10;i++){
        let numero = parseInt(prompt("Ingrese el número " + (i+1)+ ":"));
        if(isNaN(numero)){ 
            alert("Número inválido. Intente nuevamente.");
            i--;
        }
        else if(numero%2===0){
            pares++;
        }
        else{
            impares++;
        }
    }
    alert("Números pares: " + pares + "\nNúmeros impares: " + impares);
}

/*Ejercicio 6:
Tabla de multiplicar. El usuario ingresa un número y se muestra su tabla del 1 al 12. Programa iterativo */
function tablaMultiplicar(){
    let numero=parseInt(prompt("Ingrese un número para ver su tabla de multiplicar:"));
    if(isNaN(numero)){
        alert("Número inválido. Intente nuevamente.");
        return;
    }   
    let resultado="Tabla de multiplicar del " + numero + ":\n";
    for(let i=1;i<=12;i++){
        resultado += numero + " x " + i + " = " + (numero*i) + "\n";
    }
    alert(resultado);
}

/*Ejercicio 7:
Cajero automático. El usuario ingresa un monto a retirar. El programa debe indicar cuántos billetes de 100, 50, 20 y 10 se 
entregan. (Debe ser la menor cantidad de billetes). Programa iterativo*/
function cajeroAutomatico(){
    let monto =parseInt(prompt("Ingrese el monto a retirar (múltiplo de 10):"));
    if(isNaN(monto)||monto<=0||monto%10!==0){
        alert("Monto inválido. Intente nuevamente.");
        return;
    }
    let billetes100=Math.floor(monto/100);
    monto = monto % 100;
    let billetes50=Math.floor(monto/50);
    monto = monto % 50;
    let billetes20=Math.floor(monto/20);
    monto = monto % 20;
    let billetes10=Math.floor(monto/10);
    alert("Se entregarán:\nBilletes de 100: " + billetes100 + "\nBilletes de 50: " + billetes50 + "\nBilletes de 20: " + billetes20 + "\nBilletes de 10: " + billetes10);
}

/*Ejercicio 8:
Números primos en rango. Pide un número y muestra todos los primos entre 1 y dicho número. Programa iterativo*/
function mostrarPrimos(){
    let limite =parseInt(prompt("Ingrese un número para mostrar los números primos entre 1 y ese número:"));
    if(isNaN(limite)||limite<2){
        alert("Número inválido. Intente nuevamente.");
        return;
    }
    let resultado="Números primos entre 1 y " + limite + ":\n";
    for(let num =2;num<=limite;num++){
        let esPrimo =true;
        for(let i=2;i<=Math.sqrt(num);i++){
            if(num%i===0){
                esPrimo=false;
                break;
            }
        }
        if(esPrimo){
            resultado += num + " ";
        }
    }
    alert(resultado);
}

/*Ejercicio 9:
Suma todos los números desde 1 hasta N, pero omite los múltiplos de 5. Programa iterativo*/
function sumaOmitiendoMultiplosDe5(){
    let N =parseInt(prompt("Ingrese un número N para sumar desde 1 hasta N, omitiendo múltiplos de 5:"));
    if(isNaN(N)||N<1){
        alert("Número inválido. Intente nuevamente.");
        return;
    }
    let suma =0;
    for(let i=1;i<=N;i++){
        if(i%5!==0){
            suma+=i;
        }
    }
    alert("La suma desde 1 hasta " + N + " omitiendo múltiplos de 5 es: " + suma);
}

/*Ejercicio 10:
    Crea un menú con opciones: 
Calcular área del círculo 
Calcular área del rectángulo 
Salir 
El programa debe repetir hasta que el usuario elija salir. */
function menuAreas(){
    let opcion;
    do{
        opcion =parseInt(prompt("Menú:\n1. Calcular área del círculo\n2. Calcular área del rectángulo\n3. Salir\nIngrese su opción:"));
        switch(opcion){
            case 1:
                let radio =parseFloat(prompt("Ingrese el radio del circulo:"));
                if(isNaN(radio)||radio<=0){
                    alert("Radio inválido. Intente nuevamente.");
                }
                else{
                    let areaCirculo =Math.PI*Math.pow(radio,2);
                    alert("El área del círculo es: " + areaCirculo.toFixed(2));
                }
                break;
            case 2:
                let largo =parseFloat(prompt("Ingrese el largo del rectángulo:"));
                let ancho =parseFloat(prompt("Ingrese el ancho del rectángulo:"));
                if(isNaN(largo)||largo<=0||isNaN(ancho)||ancho<=0){
                    alert("Dimensiones inválidas. Intente nuevamente.");
                }
                else{
                    let areaRectangulo =largo*ancho;
                    alert("El área del rectángulo es: " + areaRectangulo.toFixed(2));
                }
                break;
            case 3:
                alert("Saliendo del programa.");
                break;
            default:
                alert("Opción inválida. Intente nuevamente.");
        }
    }while(opcion!==3);
}

/* Ejercicio 11:
Verificación de número Armstrong. Programa iterativo 
Un número de n dígitos es Armstrong si la suma de sus dígitos elevados a n da el mismo número 
Ejemplo: 153 → 1³ + 5³ + 3³ = 153. */
function esNumeroArmstrong(){
    let numero =parseInt(prompt("Ingrese un número para verificar si es un número Armstrong:"));
    if(isNaN(numero)||numero<0){
        alert("Número inválido. Intente nuevamente.");
        return;
    }
    let suma=0;
    let numeroStr =numero.toString();
    let n =numeroStr.length;
    for(let char of numeroStr){
        let digito =parseInt(char);
        suma += Math.pow(digito,n);
    }
    if(suma===numero){
        alert(numero + " es un número Armstrong.");
    }
    else{
        alert(numero + " no es un número Armstrong.");
    }
}

/*Ejercicio 12:
Menú con múltiples opciones. Crea un menú tipo consola con las siguientes opciones: 
Calcular estadísticas de N notas 
Promedio 
Valor máximo 
Valor mínimo 
Cantidad de pares e impares 
Cuántos están por encima del promedio 
Contar números pares e impares en un rango 
Generar una tabla de multiplicar 
Salir 
Debe repetirse hasta que el usuario elija la opción “Salir”.*/
function menuEstadisticas(){
    let opcion;
    do{
        opcion = parseInt(prompt("Menú de Estadísticas:\n1. Calcular estadísticas de N notas\n2. Contar números pares e impares en un rango\n3. Generar una tabla de multiplicar\n4. Salir\nIngrese su opción:"));
        switch(opcion){
            case 1:
                let N = parseInt(prompt("¿Cuántas notas desea ingresar?"));
                if(isNaN(N)||N<=0){
                    alert("Número inválido. Intente nuevamente.");
                    break;
                }
                let notas =[];
                for(let i=0;i<N;i++){
                    let nota=parseFloat(prompt("Ingrese la nota " + (i+1) + ":"));
                    if(isNaN(nota)||nota<0||nota>20){
                        alert("Nota inválida. Intente nuevamente.");
                        i--;
                    }else{
                        notas.push(nota);
                    }
                }
                let suma=notas.reduce((a,b)=>a+b,0);
                let promedio=suma/notas.length;
                let maximo=Math.max(...notas);
                let minimo=Math.min(...notas);
                let Notaspares=notas.filter(n=>n%2===0).length;
                let Notasimpares=notas.filter(n=>n%2!==0).length;
                let porEncimaPromedio=notas.filter(n=>n>promedio).length;
                alert("Estadísticas:\nPromedio: " + promedio.toFixed(2) + "\nValor máximo: " + maximo + "\nValor mínimo: " + minimo + "\nCantidad de pares: " + Notaspares + "\nCantidad de impares: " + Notasimpares + "\nCantidad por encima del promedio: " + porEncimaPromedio);
                break;
            case 2:
                let inicio = parseInt(prompt("Ingrese el inicio del rango:"));
                let fin = parseInt(prompt("Ingrese el fin del rango:"));
                if(isNaN(inicio)||isNaN(fin)||inicio>=fin){
                    alert("Rango inválido. Intente nuevamente.");
                    break;
                }
                let pares=0;
                let impares=0;
                for(let i=inicio;i<=fin;i++){
                    if(i%2===0){
                        pares++;
                    }else{
                        impareso++;
                    }
                }
                alert("En el rango de " + inicio + " a " + fin + " hay:\nPares: " + pares + "\nImpares: " + impares);
                break;
            case 3:
                let numero = parseInt(prompt("Ingrese un número para generar su tabla de multiplicar:"));
                if(isNaN(numero)){
                    alert("Número inválido. Intente nuevamente.");
                    break;
                }
                let tabla="";
                for(let i=1;i<=10;i++){
                    tabla += numero + " x " + i + " = " + (numero*i) + "\n";
                }
                alert("Tabla de multiplicar de " + numero + ":\n" + tabla);
                break;
            case 4:
                alert("Saliendo del programa.");
                break;
            default:
                alert("Opción inválida. Intente nuevamente.");
        }
    }while(opcion!==4);
}

/*Ejercicio 13:
Un supermercado desea una app que simule un carrito de compras muy simple 
El usuario puede agregar productos uno por uno, indicando sólo su precio, hasta que decida no continuar 
Al terminar, mostrar: 
El total parcial a pagar 
Si el total supera 100, mostrar el mensaje "Tiene un descuento del 10%" y aplicar el descuento 
Si el total está entre 50 y 100, mostrar "Gana un cupón de 5%" y aplicar el descuento 
Si el total es menor que 50, mostrar "No aplica descuento" 
Finalmente, mostrar el total final a pagar*/
function carritoCompras(){
    let total =0;
    let continuar = true;
    while(continuar){
        let precio =parseFloat(prompt("Ingrese el precio del producto:"));
        if(isNaN(precio)||precio<0){
            alert("Precio inválido. Intente nuevamente.");
        }
        else{
            total+=precio;   
        }
        continuar = confirm("¿Desea agregar otro producto?");
    }
    let mensaje = "Total parcial: $" + total.toFixed(2) + "\n";
    let totalFinal = total;
    if(total >100){
        mensaje += "Tiene un descuento del 10%\n";
        totalFinal = total * 0.9;
    }
    if(total >=50 && total <=100){
        mensaje += "Gana un cupón de 5%\n";
        totalFinal = total * 0.95;
    }
    if(total <50){
        mensaje += "No aplica descuento\n";
    }
    alert(mensaje + "Total final a pagar: $" + totalFinal.toFixed(2));
}

/*Ejercicio 14:
    Mismo ejercicio anterior, pero con un límite en su presupuesto. La app no deberá permitir que se pase del presupuesto y no 
deberá considerar el último producto */
function carritoComprasConPresupuesto(){
    let presupuesto=parseFloat(prompt("Ingrese su presupuesto total:"));
    if(isNaN(presupuesto)||presupuesto<=0){
        alert("Presupuesto inválido. Intente nuevamente.");
        return;
    }
    let total =0;
    let continuar = true;
    while(continuar){
        let precio =parseFloat(prompt("Ingrese el precio del producto:"));
        if(isNaN(precio)||precio<0){
            alert("Precio inválido. Intente nuevamente.");
        }
        else{
            if(total +precio>presupuesto){
                alert("No puede agregar este producto, excede su presupuesto.");
                break;
            } else{
                total+=precio;
            }
        }
        continuar = confirm("¿Desea agregar otro producto?");
    }
    let mensaje ="Presupuesto: $" + presupuesto.toFixed(2) + "\n";
    mensaje = "Total parcial: $" + total.toFixed(2) + "\n";
    let totalFinal = total;
    if(total >100){
        mensaje += "Tiene un descuento del 10%\n";
        totalFinal = total * 0.9;
    }
    if(total >=50 && total <=100){
        mensaje += "Gana un cupón de 5%\n";
        totalFinal = total * 0.95;
    }
    if(total <50){
        mensaje += "No aplica descuento\n";
    }
    alert(mensaje + "Total final a pagar: $" + totalFinal.toFixed(2));
}