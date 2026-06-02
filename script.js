const cards = document.querySelectorAll(".recipe-card");

cards.forEach(card => {

  card.addEventListener("click", () => {

    alert("Receita aberta!");

  });

});