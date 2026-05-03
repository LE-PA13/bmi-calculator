let waga = prompt("Podaj wagę w kg:");
let wzrost = prompt("Podaj wzrost w metrach (np. 1.80):");

function obliczBMI(waga, wzrost) {
  let bmi = waga / (wzrost * wzrost);
  
  if (bmi < 18.5) {
    return "BMI: " + bmi.toFixed(1) + " — niedowaga";
  } else if (bmi < 25) {
    return "BMI: " + bmi.toFixed(1) + " — norma";
  } else {
    return "BMI: " + bmi.toFixed(1) + " — nadwaga";
  }
}
let waga = prompt("Podaj wagę w kg:");
let wzrost = prompt("Podaj wzrost w metrach (np. 1.80):");

function obliczBMI(waga, wzrost) {
  let bmi = waga / (wzrost * wzrost);
  
  if (bmi < 18.5) {
    return "BMI: " + bmi.toFixed(1) + " — niedowaga";
  } else if (bmi < 25) {
    return "BMI: " + bmi.toFixed(1) + " — norma";
  } else {
    return "BMI: " + bmi.toFixed(1) + " — nadwaga";
  }
}

alert(obliczBMI(waga, wzrost));
alert(obliczBMI(waga, wzrost)); 
