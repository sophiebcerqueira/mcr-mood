function analisarHumor() {

  let humor = document.getElementById("humor").value;

  let titulo = document.getElementById("tituloResultado");
  let texto = document.getElementById("textoResultado");
  let imagem = document.getElementById("imagem");

  // TRISTE
  if (humor === "triste") {

    titulo.innerHTML = "Three Cheers For Sweet Revenge";

    texto.innerHTML =
      "Você combina com músicas emocionais e intensas como Helena e The Ghost of You.";

    imagem.src =
      "https://upload.wikimedia.org/wikipedia/pt/a/a6/Three_Cheers_for_Sweet_Revenge.jpg";
  }

  // REBELDE
  else if (humor === "rebelde") {

    titulo.innerHTML = "Danger Days";

    texto.innerHTML =
      "Sua vibe lembra os Killjoys: energia, rebeldia e caos.";

    imagem.src =
      "https://akamai.sscdn.co/uploadfile/letras/albuns/f/c/1/7/123321751981617.jpg";
  }

  // ANIMADO
  else if (humor === "animado") {

    titulo.innerHTML = "The Black Parade";

    texto.innerHTML =
      "Você está pronto para cantar Welcome to the Black Parade!";

    imagem.src =
      "https://upload.wikimedia.org/wikipedia/pt/thumb/d/dc/The_Black_Parade.jpg/250px-The_Black_Parade.jpg";
  }

  // CALMO
  else if (humor === "calmo") {

    titulo.innerHTML = "I Brought You My Bullets, You Brought Me Your Love";

    texto.innerHTML =
      "Você parece mais introspectivo hoje. Pronto para recitar Demolition Lovers em Monroeville.";

    imagem.src =
      "https://upload.wikimedia.org/wikipedia/pt/3/39/I_Brought_You_My_Bullets%2C_You_Brought_Me_Your_Love.jpg";
  }

}