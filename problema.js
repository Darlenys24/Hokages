const hokages = {
    hashirama: {
      nombre: "Hashirama Senju (Primer Hokage)",
      imagen: "https://i.pinimg.com/736x/c1/83/58/c183588335546f2b83de8e112a56e5f3.jpg",
      descripcion: `
      Hashirama Senju fue el fundador de la Aldea Oculta de la Hoja junto con su antiguo amigo y rival, Madara Uchiha. 
      Conocido como “El Dios Shinobi”, poseía una fuerza y regeneración sobrehumanas gracias a su liberación de madera, 
      un poder único que le permitía manipular la naturaleza misma. Su liderazgo se basó en la paz y en la idea de unir a los clanes para evitar guerras.
      <br><br>
      Más allá de su poder, Hashirama se distinguió por su bondad, empatía y visión de un mundo donde los niños no tuvieran que morir en batalla. 
      Su legado se mantuvo vivo a través de las generaciones, estableciendo las bases de lo que sería Konoha: una aldea fundada en la esperanza y la cooperación.`
    },
    tobirama: {
      nombre: "Tobirama Senju (Segundo Hokage)",
      imagen: "https://i.pinimg.com/736x/9f/48/19/9f48191f77449b226721f03ba69e15f3.jpg",
      descripcion: `
      Tobirama, hermano menor de Hashirama, fue un genio táctico y uno de los más grandes innovadores del mundo ninja. 
      Creó numerosas técnicas y sistemas administrativos, como la Academia Ninja, los ANBU y los Exámenes Chunin. 
      <br><br>
      Aunque era estricto y calculador, su objetivo siempre fue mantener el orden y la estabilidad en Konoha. 
      Su mentalidad práctica y su compromiso con la seguridad lo convirtieron en un líder respetado, aunque temido por algunos. 
      Su influencia moldeó profundamente la estructura moderna de la aldea.`
    },
    hiruzen: {
      nombre: "Hiruzen Sarutobi (Tercer Hokage)",
      imagen: "https://i.pinimg.com/736x/86/c6/19/86c6196a08c79d408ebef2282699b638.jpg",
      descripcion: `
      Conocido como “El Profesor”, Hiruzen dominaba todas las técnicas de Konoha y fue un símbolo de sabiduría. 
      Fue maestro de los tres Sannin legendarios: Jiraiya, Tsunade y Orochimaru. 
      <br><br>
      Durante su mandato, enfrentó desafíos enormes, incluyendo guerras y traiciones internas, pero siempre priorizó el bienestar de la aldea. 
      Su liderazgo compasivo y su sentido de responsabilidad dejaron una marca imborrable en la historia ninja.`
    },
    minato: {
      nombre: "Minato Namikaze (Cuarto Hokage)",
      imagen: "https://i.pinimg.com/736x/f9/2e/86/f92e86fca5f43ff9846767f2c0170d2e.jpg",
      descripcion: `
      Conocido como “El Relámpago Amarillo de Konoha”, Minato fue uno de los ninjas más rápidos y brillantes de su época. 
      Su técnica de teletransportación, el Hiraishin no Jutsu, lo hizo prácticamente invencible en batalla. 
      <br><br>
      Más allá de su poder, Minato fue un líder noble y un padre amoroso. 
      Se sacrificó para salvar la aldea sellando al Kyūbi dentro de su hijo, Naruto Uzumaki. 
      Su valentía y sacrificio simbolizan el amor y la entrega total por su gente.`
    },
    tsunade: {
      nombre: "Tsunade Senju (Quinta Hokage)",
      imagen: "https://i.pinimg.com/736x/d9/a3/d5/d9a3d59320ec07296c131acb644cf5fd.jpg",
      descripcion: `
      Nieta de Hashirama, Tsunade es una de las kunoichis más poderosas y la médica ninja más reconocida del mundo. 
      Su fuerza física es impresionante y su conocimiento médico salvó innumerables vidas durante las guerras. 
      <br><br>
      Como Hokage, revitalizó Konoha tras los ataques de Orochimaru y Pain, demostrando que la compasión y la fuerza pueden coexistir. 
      Su liderazgo marcó el renacer de la aldea y abrió el camino para nuevas generaciones de ninjas.`
    },
    kakashi: {
      nombre: "Kakashi Hatake (Sexto Hokage)",
      imagen: "https://i.pinimg.com/736x/09/94/cc/0994cc8f4ffeccdbc2e4e5915e68a404.jpg",
      descripcion: `
      Kakashi, discípulo de Minato, es conocido como “El Ninja Copia” por su dominio del Sharingan y su inteligencia en combate. 
      Tras la Cuarta Guerra Ninja, asumió el rol de Hokage para guiar la reconstrucción de Konoha. 
      <br><br>
      Su mandato se caracterizó por la paz, el equilibrio y el progreso tecnológico. 
      A pesar de su pasado doloroso, Kakashi se convirtió en un símbolo de superación y liderazgo tranquilo.`
    },
    naruto: {
      nombre: "Naruto Uzumaki (Séptimo Hokage)",
      imagen: "https://i.pinimg.com/736x/53/db/c8/53dbc86802bcc2dbd860009fb36f329a.jpg",
      descripcion: `
      Naruto es el héroe que cambió el destino del mundo ninja. 
      De ser un niño rechazado por tener al Kyūbi sellado dentro de sí, se convirtió en el Hokage más querido y respetado. 
      <br><br>
      Su historia representa la perseverancia, la amistad y la creencia en uno mismo. 
      Logró unir a todas las naciones shinobi, demostrando que la paz se puede alcanzar con empatía y comprensión. 
      Como Séptimo Hokage, Naruto es el símbolo viviente del legado de Konoha.`
    }
  };
  
  const detalle = document.getElementById("detalle-hokage");
  const contenido = document.getElementById("contenido");
  const cerrar = document.getElementById("cerrar");
  
  document.querySelectorAll(".hokage").forEach(h => {
    h.addEventListener("click", () => {
      const id = h.dataset.id;
      const data = hokages[id];
      contenido.innerHTML = `
        <img src="${data.imagen}" alt="${data.nombre}">
        <h2>${data.nombre}</h2>
        <p>${data.descripcion}</p>
      `;
      detalle.classList.remove("oculto");
      window.scrollTo(0, 0);
    });
  });
  
  cerrar.addEventListener("click", () => {
    detalle.classList.add("oculto");
  });
  