<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>POKE-API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    

    <header>
        <h1>🔴  PokeApi  🔴</h1>
        <p>Busca informacion sobre tus Pokes favoritos</p>
    </header>
  <input type="text" id="pokemonn" placeholder="Escribe un pokemon...">
    <button onclick="buscarpokemon()">Buscar</button>
    <br><br>

    <div id="error-msg"></div>

    <div id="resultado">
        <img id="imagen" src="" alt="">
        <p>Nombre: <span id="nombre"></span></p>
        <p>Tipo: <span id="tipo"></span></p>
        <p>Peso: <span id="peso"></span></p>
        <p>Altura: <span id="altura"></span></p>
        <p>Habilidades: <span id="habilidades"></span></p>
    </div>

    <h2>Lista de Pokémon</h2>
    <div id="lista-pokemons"></div>

</body>
    <script src="pokeapi.js"></script>
</html>