# Proyecto Base de datos conectada a pagina web

##Integrantes:

-- Samuel Lizana
-- Patricio Campos


## Este Proyecto muestra animatronicos de la saga de videojuegos Five Nights at Freddy's

Contiene:

- Backend que contiene server.js, lo que permite conectar y hacer funcionar la base de datos
- Base de datos MySQL
- Frontend, que contiene html, css y js, ademas de imagenes utilizadas
- La pagina web permite filtrar animatronicos segun los juegos.


## Configurar para hacer funcionar:

1. Lo primero es hacer funcionar la base de datos en MySQL Workbench, donde cargaremos los datos.
2. Despues conectaremos la base de datos a server.js, especificando el nombre de la base de datos,
    usuario y contraseña.
3. En la consola, nos ubicaremos por medio del comando cd en la carpeta backend.
4. Aqui ejecutaremos los comandos "npm init -y", "npm install express mysql2 cors", lo que hara funcionar
    el server.js correctamente.
5. Despues se ejecuta "node server.js" permitiendo hacer funcionar correctamente la pagina


## Funcionamiento de la pagina:

-- La pagina muestra en pantalla todos los animatronicos de la base de datos con sus imagenes, nombre
    y juego donde aparece
-- La pagina tiene una Navbar que permite al usuario filtrar a los animatronicos por el juego en especifico.
    Ejemplo: si se escribe Fnaf 1, mostrara los animatronicos de ese juego.
-- La pagina permite escribir de manera mas acortada el nombre del juego, lo que permite al usuario
    una busqueda mas comoda.


## Uso de ThunderClient:

-- Se uso ThunderClient para probar la ruta localhost:3000/api/datos
-- Codigo de estado: 200 OK
-- Respuesta: JSON con todos los animatronicos de la base de datos.

Resultados enviados:

[
  {
    "ID_Animatronic": 1,
    "Animatronic_Name": "Freddy Fazbear",
    "Fnaf": "Fnaf 1",
    "Animatronic_Image": "Freddy Fazbear.png"
  },
  {
    "ID_Animatronic": 2,
    "Animatronic_Name": "Bonnie",
    "Fnaf": "Fnaf 1",
    "Animatronic_Image": "Bonnie.png"
  },
  {
    "ID_Animatronic": 3,
    "Animatronic_Name": "Chica",
    "Fnaf": "Fnaf 1",
    "Animatronic_Image": "Chica.png"
  }
  ...
]