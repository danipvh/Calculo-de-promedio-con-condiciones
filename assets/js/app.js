let nota1=parseFloat(prompt("Ingrese la nota 1:"));
let nota2=parseFloat(prompt("Ingrese la nota 2:"));
let nota3=parseFloat(prompt("Ingrese la nota 3:"));

let promedio=(nota1+nota2+nota3)/3;
promedio = Math.round(promedio * 10) / 10;

alert("Tu promedio es: " + promedio);

if(promedio>=6.0){
    document.writeln("Excelente! Tienes promedio " + promedio);
    console.log("Excelente! Tienes promedio " + promedio);
}else if(promedio >=5.0 && promedio <6.0){
    document.writeln("Tienes promedio " + promedio + ". sigue adelante, puedes mejorar!");
    console.log("Tienes promedio " + promedio + ". sigue adelante, puedes mejorar!");
}else if( promedio <5.0 && promedio >=4.0){
    document.writeln("Tienes promedio " + promedio + ". Debes esforzarte más.");
    console.log("Tienes promedio " + promedio + ". Debes esforzarte más.");

}else{
    document.writeln("Has reprobado con promedio " + promedio + ". Continúa intentándolo.");
    console.log("Has reprobado con promedio " + promedio + ". Continúa intentándolo."); 
}