async function btn() {


const var_digital = document.getElementById("abc").value;

const Avar = `https://api.disneyapi.dev/character/${var_digital}`;

const Valor_do_perso = Avar

const Bvar = await fetch(Valor_do_perso); 
const objetvar = await Bvar.json(); 
const person = objetvar.data; 


document.getElementById(
    "perso"
).innerHTML = person && person.imageUrl ? `
<img src="${person.imageUrl}">
` : ""; 
document.getElementById(
    "nome"
).innerHTML = person && person.name ? "Nome Do Personagem EScolhido : " +
 person.name : "PERSONAGEM NÃO ENCONTRADO!!!@!!!";  

}
