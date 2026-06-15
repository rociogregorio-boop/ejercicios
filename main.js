let cuentaA =5;
let cuentaB = 10;


console.log("Cuenta A:", cuentaA); // 5
console.log("Cuenta B:", cuentaB); // 10

cuentaA = cuentaA + cuentaB; 

cuentaB = cuentaA - cuentaB;

cuentaA = cuentaA - cuentaB;


console.log("Cuenta A:", cuentaA); 
console.log("Cuenta B:", cuentaB); 

//////////////////////
let nivel = 22;
let puntosHonor = 100;
let tienePaseVip = false;

let puedeEntrar = (nivel >= 20) && (puntosHonor === 100 || tienePaseVip);

let servR = puedeEntrar 
    ? "¡Acceso concedido! Bienvenido al servidor exclusivo." 
    : "Acceso denegado. No cumplís con los requisitos de seguridad.";

console.log(servR);
