let imeIprezime = "Mirela Slavica";

//Ispišite broj znakova vašeg imena i prezimena
console.log(imeIprezime.length);


//Ispišite prvo slovo imena
console.log(imeIprezime.charAt(0));


//Ispišite samo prezime
console.log(imeIprezime.slice(7,14));


//Ispišite podatke u sljedećem formatu: Ime-Prezime
let razdvoji = imeIprezime.split(" ");
console.log(razdvoji);
let rezultat = razdvoji[0] + "-" + razdvoji[1];
console.log(rezultat);

//jednostavniji nacin zadatka Ime-Prezime
console.log(imeIprezime.replace(" ", "-"));