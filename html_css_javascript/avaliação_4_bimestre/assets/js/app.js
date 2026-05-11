const con = (id) => document.querySelector(id);

console.log(con("#msg-produtos"));

const msg = "<h1>Testando novas funcionalidades</h1>";

con("#msg-produtos").innerHTML = msg || "erro";
