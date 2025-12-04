let ad = prompt("Adınızı daxil edin:");
let soyad = prompt("Soyadınızı daxil edin:");

console.log("Salam, " + ad + " " + soyad + "!");
alert("Salam, " + ad + " " + soyad + "!");
let eded = prompt("Dörd rəqəmli ədəd daxil edin:");

let c1 = Number(eded[0]);
let c2 = Number(eded[1]);
let c3 = Number(eded[2]);
let c4 = Number(eded[3]);

let cem = c1 + c2 + c3 + c4;

console.log("Rəqəmlərin cəmi: " + cem);
alert("Rəqəmlərin cəmi: " + cem);
let yas = Number(prompt("Yaşınızı daxil edin:"));

if (yas < 18) {
    alert("İcazə verilmədi");
    console.log("İcazə verilmədi");
} else {
    alert("İcazə verildi");
    console.log("İcazə verildi");
}
