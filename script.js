//BOTTONE "TORNA IN ALTO"
let mybutton = document.getElementById("btnTornaSu");

//L'UTENTE SCORRE E COMPARE IL BOTTONE
window.onscroll = function () {
  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
};

// QUANDO L'UTENTE CLICCA IL BOTTONE, SCORRE FINO ALL'INIZIO DELLA PAGINA
function tornaSu() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}
