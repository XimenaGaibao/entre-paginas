import { Link } from "react-router-dom";
import RecomendacionCard from "../components/RecomendacionCard";
import { useState, useEffect } from "react";
import RecomendacionService from "../services/RecomendacionService";

// Recupera las preferencias guardadas en el navegador
const obtenerPreferencias = () => {
  try {
    const preferencias = localStorage.getItem("preferenciasLiterarias");

    // Convierte el texto JSON en un objeto de JavaScript
    return preferencias ? JSON.parse(preferencias) : null;
  } catch {
    return null;
  }
};

// Página que muestra las recomendaciones personalizadas
const Recomendaciones = () => {
  // Obtiene las preferencias literarias del usuario
  const [preferencias] = useState(() => obtenerPreferencias());

  // Estados de las recomendaciones
  const [recomendaciones, setRecomendaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Consultar las recomendaciones
  useEffect(() => {
    let activo = true;

    const cargarRecomendaciones = async () => {
      try {
        if (!preferencias) return;
        const resultados = await RecomendacionService(preferencias);

        if (activo) {
          setRecomendaciones(resultados);
        }
      } catch (error) {
        if (activo) {
          setError("No fue posible generar recomendaciones");
          console.error(error);
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };
    cargarRecomendaciones();

    return () => {
      activo = false;
    };
  }, [preferencias]);

  return (
    <>
      <main className="home pb-24 font-mono">
        {/* Presentación de la página */}
        <div className="mb-8">
          <span className="text-xs font-medium uppercase tracking-widest text-amber-800">
            Selección personal
          </span>

          <h1 className="mt-3 font-serif text-4xl font-medium leading-tight text-stone-900 sm:text-5xl">
            Lecturas para ti
          </h1>

          <p className="mt-3 text-xs leading-relaxed text-stone-600 sm:text-sm">
            Descubre historias seleccionadas según tus gustos literarios.
          </p>
        </div>

        {/* Estado de carga */}
        {preferencias && cargando && (
          <p className="mt-8 text-center text-sm text-stone-500">
            Buscando tu próxima lectura...
          </p>
        )}

        {/* Mensaje de error */}
        {error && (
          <p className="mt-8 text-center text-xs text-red-700">{error}</p>
        )}

        {/* Si no existen preferencias, invita al usuario a configurarlas */}
        {!preferencias && (
          <div className="rounded-xl border border-stone-200 bg-white p-6 text-center">
            <h2 className="font-serif text-2xl text-stone-900">
              Conozcamos tus gustos
            </h2>

            <p className="mt-3 text-xs leading-relaxed text-stone-600">
              Configura tus preferencias para recibir recomendaciones
              personalizadas.
            </p>

            <Link
              to="/gustos-literarios"
              className="mt-5 inline-block rounded-lg bg-amber-800 px-5 py-3 text-xs text-white no-underline hover:bg-amber-900"
            >
              Configurar mis gustos
            </Link>
          </div>
        )}

        {/* Si existen preferencias, muestra los resultados */}
        {preferencias &&  !cargando && !error &&(
          <>
            {/* Cantidad de recomendaciones obtenidas */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-stone-500">
                {recomendaciones.length} libros recomendados
              </p>

              <Link
                to="/gustos-literarios"
                className="text-xs text-amber-800 underline underline-offset-4"
              >
                Editar mis gustos
              </Link>
            </div>

            {/* Recorre los resultados generados por el recomendador */}
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {recomendaciones.map((libro) => (
                <RecomendacionCard key={libro.id} libro={libro} />
              ))}
            </section>

            {/* Mensaje cuando el algoritmo no encuentra coincidencias */}
            {recomendaciones.length === 0 && (
              <div className="rounded-xl border border-stone-200 bg-white p-6 text-center">
                <h2 className="font-serif text-2xl text-stone-900">
                  Aún no encontramos tu próxima lectura
                </h2>

                <p className="mt-3 text-xs leading-relaxed text-stone-600">
                  Prueba seleccionando otros géneros o temas de interés.
                </p>

                <Link
                  to="/gustos-literarios"
                  className="mt-5 inline-block text-xs text-amber-800 underline"
                >
                  Actualizar preferencias
                </Link>
              </div>
            )}
          </>
        )}
      </main>
    </>
  );
};

export default Recomendaciones;
