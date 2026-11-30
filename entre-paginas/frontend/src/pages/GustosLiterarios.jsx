import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X, Check } from "lucide-react";
import Buscador from "../components/Buscador";

import {
  obtenerGeneros,
  obtenerIdiomas,
  obtenerLibrosPopulares,
  obtenerLibroPorId,
  buscarLibros,
} from "../services/libros";

// Temas disponibles para personalizar las recomendaciones
const temas = [
  { nombre: "Magia", valor: "magic" },
  { nombre: "Aventura", valor: "adventure" },
  { nombre: "Amistad", valor: "friendship" },
  { nombre: "Amor", valor: "love" },
  { nombre: "Supervivencia", valor: "survival" },
  { nombre: "Familia", valor: "family" },
  { nombre: "Misterio", valor: "mystery" },
  { nombre: "Crimen", valor: "crime" },
  { nombre: "Viajes", valor: "travel" },
  { nombre: "Mitología", valor: "mythology" },
  { nombre: "Guerra", valor: "war" },
  { nombre: "Superación personal", valor: "personal growth" },
  { nombre: "Naturaleza", valor: "nature" },
  { nombre: "Sociedad", valor: "society" },
  { nombre: "Tecnología", valor: "technology" },
  { nombre: "Psicología", valor: "psychology" },
  { nombre: "Venganza", valor: "revenge" },
  { nombre: "Identidad", valor: "identity" },
  { nombre: "Dragones", valor: "dragons" },
  { nombre: "Distopía", valor: "dystopia" },
];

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
  const navigate = useNavigate();

  // Guarda los géneros favoritos seleccionados por el usuario
  const [generosFavoritos, setGenerosFavoritos] = useState(
    () => obtenerPreferencias().generos || [],
  );

  // Guarda los temas de interes selecionados por el usuario
  const [temasInteres, setTemasInteres] = useState(() =>
    (obtenerPreferencias().temas || []).filter((tema) =>
      temas.some((t) => t.valor === tema),
    ),
  );

  // Idiomas seleccionados
  const [idiomasPreferidos, setIdiomasPreferidos] = useState(
    () => obtenerPreferencias().idiomas || [],
  );

  // Guarda los id de los libros selecionados por el usuario
  const [librosFavoritos, setLibrosFavoritos] = useState(() =>
    (obtenerPreferencias().libros || [])
      .filter((id) => typeof id === "string")
      .slice(0, 3),
  );

  // Datos obtenidos por la API
  const [generos, setGeneros] = useState([]);
  const [libros, setLibros] = useState([]);
  const [idiomas, setIdiomas] = useState([]);

  // Información de los libros seleccionados
  const [librosSeleccionados, setLibrosSeleccionados] = useState([]);

  // Estado del buscador
  const [busqueda, setBusqueda] = useState("");

  // Controlar la cantidad de generos visibles
  const [verGeneros, setVerGeneros] = useState(false);

  // Estados dde carga y mensajes
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Cargar los géneros e idiomas disponibles
  useEffect(() => {
    let activo = true;
    Promise.all([obtenerGeneros(), obtenerIdiomas()])
      .then(([datosGeneros, datosIdiomas]) => {
        if (activo) {
          setGeneros(datosGeneros);
          setIdiomas(datosIdiomas);
        }
      })
      .catch((error) => {
        if (activo) {
          setMensaje("No se cargaron los géneros e idomas disponibles");
          console.error(error);
        }
      });
    return () => {
      activo = false;
    };
  }, []);

  // Recuperar los datos de los favoritos seleccionados
  useEffect(() => {
    let activo = true;

    Promise.allSettled(librosFavoritos.map((id) => obtenerLibroPorId(id))).then(
      (resultados) => {
        if (activo) {
          const seleccionados = resultados
            .filter((resultado) => resultado.status === "fulfilled")
            .map((resultado) => resultado.value);

          setLibrosSeleccionados(seleccionados);
        }
      },
    );

    return () => {
      activo = false;
    };
  }, [librosFavoritos]);

  // Buscar libros en el catálogo real
  useEffect(() => {
    let activo = true;

    const cargarLibros = async () => {
      setCargando(true);
      setError("");

      try {
        const texto = busqueda.trim();

        const resultados = texto
          ? await buscarLibros(texto, 12)
          : await obtenerLibrosPopulares(6);

        if (activo) {
          setLibros(resultados);
        }
      } catch (error) {
        if (activo) {
          setError("No fue posible cargar los libros.");
          console.error(error);
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    // Esperar antes de ejecutar la búsqueda
    const temporizador = setTimeout(cargarLibros, 350);

    return () => {
      activo = false;
      clearTimeout(temporizador);
    };
  }, [busqueda]);

  // Agregar o eliminar un género
  const seleccionarGenero = (genero) => {
    if (generosFavoritos.includes(genero)) {
      setGenerosFavoritos(generosFavoritos.filter((g) => g !== genero));
    } else {
      setGenerosFavoritos([...generosFavoritos, genero]);
    }
  };

  // Agregar o eliminar un tema
  const seleccionarTema = (tema) => {
    if (temasInteres.includes(tema)) {
      setTemasInteres(temasInteres.filter((t) => t !== tema));
    } else {
      setTemasInteres([...temasInteres, tema]);
    }
  };

  // Agregar o eliminar un idioma
  const seleccionarIdioma = (idioma) => {
    if (idiomasPreferidos.includes(idioma)) {
      setIdiomasPreferidos(idiomasPreferidos.filter((i) => i !== idioma));
    } else {
      setIdiomasPreferidos([...idiomasPreferidos, idioma]);
    }
  };

  // Agregar o eliminar un libro favorito
  const seleccionarLibro = (id) => {
    if (librosFavoritos.includes(id)) {
      setLibrosFavoritos(librosFavoritos.filter((l) => l !== id));
    } else if (librosFavoritos.length < 3) {
      setLibrosFavoritos([...librosFavoritos, id]);
    }
  };

  // Mostrar inicialmente los 15 géneros principales
  const generosVisibles = verGeneros
    ? generos
    : [...new Set([...generos.slice(0, 15), ...generosFavoritos])];

  // Guardar las preferencias literarias
  const guardarPreferencias = () => {
    // Validar la cantidad de libros favoritos
    if (librosFavoritos.length === 0 || librosFavoritos.length > 3) {
      setMensaje("Selecciona entre uno y tres libros favoritos.");
      return;
    }

    // Agrupar las preferencias
    const preferencias = {
      generos: generosFavoritos,
      idiomas: idiomasPreferidos,
      temas: temasInteres,
      libros: librosFavoritos,
    };

    try {
      localStorage.setItem(
        "preferenciasLiterarias",
        JSON.stringify(preferencias),
      );

      navigate("/recomendaciones");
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
        <div className="mt-4 flex max-h-60 flex-wrap gap-3 overflow-y-auto">
          {/* Recorre los géneros disponibles */}
          {generosVisibles.map((genero) => (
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
              {genero}
            </button>
          ))}

          {/* Mostrar u ocultar los demás géneros */}
          {generos.length > 15 && (
            <button
              type="button"
              onClick={() => setVerGeneros(!verGeneros)}
              className="cursor-pointer rounded-full border border-stone-300 bg-white px-4 py-2 text-xs text-amber-800"
            >
              {verGeneros ? "Ver menos" : "Ver todos"}
            </button>
          )}
        </div>
        {/* Muestra la cantidad de géneros seleccionados actualmente */}
        <p className="mt-4 text-xs text-stone-500">
          {generosFavoritos.length} géneros seleccionados
        </p>
      </section>

      {/* Selección de idiomas de lectura */}
      <section className="mt-10 border-t border-stone-200 pt-8">
        <h2 className="font-serif text-2xl text-stone-900">
          ¿En qué idiomas prefieres leer?
        </h2>

        <p className="mt-2 text-xs leading-relaxed text-stone-500">
          Puedes seleccionar varios idiomas o dejar esta opción sin seleccionar.
        </p>

        <div className="mt-4 flex max-h-40 flex-wrap gap-3 overflow-y-auto">
          {idiomas.map((idioma) => (
            <button
              key={idioma}
              type="button"
              onClick={() => seleccionarIdioma(idioma)}
              aria-pressed={idiomasPreferidos.includes(idioma)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs transition-colors ${
                idiomasPreferidos.includes(idioma)
                  ? "border-amber-800 bg-amber-800 text-white"
                  : "border-stone-300 bg-white text-stone-700"
              }`}
            >
              {idioma}
            </button>
          ))}
        </div>

        <p className="mt-4 text-xs text-stone-500">
          {idiomasPreferidos.length === 0
            ? "Sin restricciones de idioma"
            : `${idiomasPreferidos.length} idiomas seleccionados`}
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
              key={tema.valor}
              type="button"
              onClick={() => seleccionarTema(tema.valor)}
              aria-pressed={temasInteres.includes(tema.valor)}
              className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs capitalize transition-colors ${
                temasInteres.includes(tema.valor)
                  ? "border-amber-800 bg-amber-800 text-white"
                  : "border-stone-300 bg-white text-stone-700"
              }`}
            >
              {tema.nombre}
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

        {/* Mostrar los favoritos aunque cambie la búsqueda */}
        {librosFavoritos.length > 0 && (
          <div className="mt-4 space-y-3">
            {librosFavoritos.map((id) => {
              const libro = librosSeleccionados.find(
                (libro) => libro.id === id,
              );
              return (
                <div
                  key={id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-amber-800 bg-amber-50 p-3"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg font-medium text-stone-900">
                      {libro?.titulo || id}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-stone-500">
                      {libro?.autor}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => seleccionarLibro(id)}
                    aria-label={`Eliminar ${libro?.titulo || id}`}
                    className="cursor-pointer rounded-full p-2 text-amber-800 hover:bg-amber-100"
                  >
                    <X size={18} />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Buscador de libros favoritos */}
        <div className="mt-6">
          <Buscador busqueda={busqueda} setBusqueda={setBusqueda} />
        </div>

        <p className="mb-3 text-xs text-stone-500">
          {busqueda.trim() ? "Resultados de búsqueda" : "Libros populares"}
        </p>

        {/* Estado de carga */}
        {cargando && (
          <p className="py-6 text-center text-xs text-stone-500">
            Buscando libros...
          </p>
        )}

        {/* Mensaje de error */}
        {!cargando && error && (
          <p className="py-6 text-center text-xs text-red-700">{error}</p>
        )}

        {/* Resultados de la búsqueda */}
        {!cargando && !error && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  librosFavoritos.includes(libro.id)
                    ? "border-amber-800 bg-amber-50"
                    : "border-stone-200 bg-white hover:bg-stone-50"
                }`}
              >
                {/* Portada del libro */}
                <div className="flex h-24 w-16 shrink-0 items-center justify-center overflow-hidden rounded bg-stone-100">
                  {libro.portada && (
                    <img
                      src={libro.portada}
                      alt={`Portada de ${libro.titulo}`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                      onError={(e) => {
                        e.currentTarget.hidden = true;
                      }}
                    />
                  )}
                </div>

                {/* Información del libro */}
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-amber-800">
                    {libro.genero}
                  </span>

                  <h3 className="mt-2 line-clamp-2 font-serif text-xl font-medium text-stone-900">
                    {libro.titulo}
                  </h3>

                  <p className="mt-1 line-clamp-2 font-mono text-xs text-stone-500">
                    {libro.autor}
                  </p>

                  {librosFavoritos.includes(libro.id) && (
                    <span className="mt-3 flex items-center gap-1 text-xs text-amber-800">
                      <Check size={14} />
                      Seleccionado
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Mensaje cuando no existen resultados */}
        {!cargando && !error && libros.length === 0 && (
          <p className="py-6 text-center text-xs text-stone-500">
            No se encontraron libros. Prueba con otro título o autor.
          </p>
        )}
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
