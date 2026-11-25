import { useState } from "react";
import libros from "../data/books.json"
import { useNavigate } from "react-router-dom";

// Recupera las preferencias almacenadas en el navegador
const obtenerPreferencias = () => {
  try {
    const preferencias = localStorage.getItem("preferenciasLiterarias");

    // Convierte el texto JSON en un objeto de JavaScript
    return preferencias ? JSON.parse(preferencias) : {};
  } catch {
    return {};
  }
};

// Componente que permite al usuario seleccionar sus gustos literarios
const GustosLiterarios = () => {

  // Permite navegar
  const navigate = useNavigate()

  // Guarda los géneros favoritos seleccionados por el usuario
  // Inicialmente el arreglo está vacío porque no hay géneros seleccionados
  const [generosFavoritos, setGenerosFavoritos] = useState(
    () => obtenerPreferencias().generos || [],
  );

  // Guarda los temas de interes selecionados por el usuario
  const [temasInteres, setTemasInteres] = useState(
    () => obtenerPreferencias().temas || [],
  );

  // Guarda los id de los libros selecionados por el usuario
  const [librosFavoritos, setLibrosFavoritos] = useState(
    () => obtenerPreferencias().libros || [],
  );

  // Guarda el mensaje de confirmación o validación
  const [mensaje, setMensaje] = useState("");

  // Obtiene los géneros disponibles sin repetirlos mediante Set
  const generos = [...new Set(libros.map((libro) => libro.genero))];
  // Obtiene todos los temas de los libros sin repetirlos
  const temas = [...new Set(libros.flatMap((libro) => libro.temas))];

  // Agrega o elimina un género de la lista de favoritos
  const seleccionarGenero = (genero) => {
    // Comprueba si el género ya está seleccionado
    if (generosFavoritos.includes(genero)) {
      // Elimina el género seleccionado del arreglo de favoritos
      setGenerosFavoritos(generosFavoritos.filter((g) => g !== genero));
    } else {
      // Conserva los géneros anteriores y agrega el nuevo género
      setGenerosFavoritos([...generosFavoritos, genero]);
    }
  };

  //Agrega o elimina un tema de la lista
  const seleccionarTema = (tema) => {
    //Verificar si ya esta seleccionado
    if (temasInteres.includes(tema)) {
      //Eliminar
      setTemasInteres(temasInteres.filter((t) => t !== tema));
    } else {
      // Deja los anteriores y agrega el nuevo
      setTemasInteres([...temasInteres, tema]);
    }
  };

  // Agrega o elimina un libro de la lista de favoritos
  const seleccionarLibro = (id) => {
    // Verifica si el libro esta seleccionado
    if (librosFavoritos.includes(id)) {
      //Eliminar libro de favoritos
      setLibrosFavoritos(librosFavoritos.filter((l) => l !== id));
    } else if (librosFavoritos.length < 3) {
      //Agrega el libro si no pasa el limite
      setLibrosFavoritos([...librosFavoritos, id]);
    }
  };
  // Guarda las preferencias literarias del usuario
  const guardarPreferencias = () => {
    // Valida que el usuario haya seleccionado al menos un género
    if (generosFavoritos.length === 0) {
      setMensaje("Selecciona al menos un género literario.")
      return
    }

    // Valida que haya seleccionado entre uno y tres libros
    if (librosFavoritos.length === 0 || librosFavoritos.length > 3) {
      setMensaje("Selecciona entre uno y tres libros favoritos");
      return;
    }

    // Agrupa las preferencias en un objeto
    const preferencias = {
      generos: generosFavoritos,
      temas: temasInteres,
      libros: librosFavoritos,
    };

    try {
      // Convierte el objeto a JSON y lo guarda en el navegador
      localStorage.setItem(
        "preferenciasLiterarias",
        JSON.stringify(preferencias),
      );

      // Despues de guardar redirige
      setMensaje("Tus preferencias se guardaron correctamente")
      navigate("/recomendaciones")
    } catch {
      setMensaje("No se pudieron guardar tus preferencias.");
    }
  };

  return (
    <main className="mx-auto max-w-4xl p-6 pb-24 font-mono">
      {/* Presentación de la pantalla de preferencias */}
      <span className="text-xs uppercase tracking-widest text-amber-800">
        Tus preferencias
      </span>

      <h1 className="mt-3 font-serif text-4xl font-medium text-stone-900">
        Conozcamos tus gustos literarios
      </h1>

      <p className="mt-3 text-xs leading-relaxed text-stone-600">
        Cuéntanos qué historias disfrutas para encontrar tu próxima lectura.
      </p>

      {/* Selección de géneros favoritos */}
      <section className="mt-8">
        <h2 className="font-serif text-2xl text-stone-900">
          ¿Qué géneros te gustan?
        </h2>

        <p className="mt-2 text-xs text-stone-500">
          Puedes seleccionar varias opciones.
        </p>

        {/* Contenedor que distribuye los botones en varias filas */}
        <div className="mt-4 flex flex-wrap gap-3">
          {/* Recorre los géneros disponibles y crea un botón por cada uno */}
          {generos.map((genero) => (
            <button
              key={genero}
              type="button"
              onClick={() => seleccionarGenero(genero)}
              aria-pressed={generosFavoritos.includes(genero)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs transition-colors ${
                generosFavoritos.includes(genero)
                  ? "border-amber-800 bg-amber-800 text-white"
                  : "border-stone-300 bg-white text-stone-700"
              }`}
            >
              {/* Muestra el nombre del género */}
              {genero}
            </button>
          ))}
        </div>

        {/* Muestra la cantidad de géneros seleccionados actualmente */}
        <p className="mt-4 text-xs text-stone-500">
          {generosFavoritos.length} géneros seleccionados
        </p>
      </section>

      {/* Selección de temas de interés */}
      <section className="mt-10 border-t border-stone-200 pt-8">
        <h2 className="font-serif text-2xl text-stone-900">
          ¿Qué temas te interesan?
        </h2>

        <p className="mt-2 font-mono text-xs text-stone-500">
          Selecciona los temas que te gustan en una lectura
        </p>

        {/* Contenedor de los temas disponibles */}
        <div className="mt-4 flex flex-wrap gap-3">
          {/* Recorre los temas y crea un botón por cada uno */}
          {temas.map((tema) => (
            <button
              key={tema}
              type="button"
              onClick={() => seleccionarTema(tema)}
              className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs capitalize transition-colors ${
                temasInteres.includes(tema)
                  ? "border-amber-800 bg-amber-800 text-white"
                  : "border-stone-300 bg-white text-stone-700"
              }`}
            >
              {tema}
            </button>
          ))}
        </div>
        {/* Muestra la cantidad de temas seleccionados */}
        <p className="mt-4 font-mono text-xs text-stone-500">
          {temasInteres.length} temas seleccionados
        </p>
      </section>

      {/* Selección de libros favoritos */}
      <section className="mt-10 border-t border-stone-200 pt-8">
        <h2 className="font-serif text-2xl text-stone-900">
          ¿Qué libros has disfrutado?
        </h2>

        <p className="mt-2 font-mono text-xs leading-relaxed text-stone-500">
          Selecciona entre uno y tres libros que te hayan gustado.
        </p>

        {/* Muestra la cantidad de libros seleccionados */}
        <p className="mt-4 font-mono text-xs font-medium text-amber-800">
          {librosFavoritos.length} de 3 libros seleccionados
        </p>

        {/* Contenedor de los libros disponibles */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Recorre el catálogo de libros */}
          {libros.map((libro) => (
            <button
              key={libro.id}
              type="button"
              onClick={() => seleccionarLibro(libro.id)}
              aria-pressed={librosFavoritos.includes(libro.id)}
              disabled={
                librosFavoritos.length === 3 &&
                !librosFavoritos.includes(libro.id)
              }
              className={`cursor-pointer rounded-xl border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                librosFavoritos.includes(libro.id)
                  ? "border-amber-800 bg-amber-50"
                  : "border-stone-200 bg-white hover:bg-stone-50"
              }`}
            >
              {/* Género literario */}
              <span className="font-mono text-[10px] uppercase tracking-widest text-amber-800">
                {libro.genero}
              </span>

              {/* Título del libro */}
              <h3 className="mt-2 font-serif text-xl font-medium text-stone-900">
                {libro.titulo}
              </h3>

              {/* Autor del libro */}
              <p className="mt-1 font-mono text-xs text-stone-500">
                {libro.autor}
              </p>

              {/* Indica si el libro está seleccionado */}
              {librosFavoritos.includes(libro.id) && (
                <p className="mt-3 font-mono text-xs text-amber-800">
                  ✓ Seleccionado
                </p>
              )}
            </button>
          ))}
        </div>
      </section>

{/* Guardar las preferencias */}
<section className="mt-10 border-t border-stone-200 pt-8">

  <h2 className="font-serif text-2xl text-stone-900">
    Tu próxima historia te espera
  </h2>

  <p className="mt-2 font-mono text-xs leading-relaxed text-stone-500">
    Guarda tus gustos literarios para recibir recomendaciones
    personalizadas.
  </p>

  {/* Botón que ejecuta la función de guardado */}
  <button
    type="button"
    onClick={guardarPreferencias}
    className="mt-5 w-full cursor-pointer rounded-lg bg-amber-800 px-5 py-4 font-mono text-xs font-medium text-white transition-colors hover:bg-amber-900"
  >
    Descubrir recomendaciones
  </button>

  {/* Muestra el mensaje de confirmación o validación */}
  {mensaje && (
    <p
      role="status"
      className="mt-4 text-center font-mono text-xs text-amber-800"
    >
      {mensaje}
    </p>
  )}

</section>

    </main>
  );
};

export default GustosLiterarios;
