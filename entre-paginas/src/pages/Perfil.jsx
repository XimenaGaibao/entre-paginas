
import { Link } from "react-router-dom"
import { UserRound, BookOpen, Heart, ChartNoAxesColumn, ChevronRight } from "lucide-react"
import { obtenerBiblioteca } from "../services/BibliotecaService"

// Componente que muestra el perfil del lector
const Perfil = () => {

  // Recupera los libros de la biblioteca personal
  const biblioteca = obtenerBiblioteca()

  // Calcula la cantidad de libros terminados
  const librosLeidos = biblioteca.filter(
    (libro) => libro.estado === "leido"
  ).length

  // Calcula la cantidad de libros que está leyendo
  const librosLeyendo = biblioteca.filter(
    (libro) => libro.estado === "leyendo"
  ).length

  // Define las opciones disponibles en el perfil
  const opciones = [
    {
      nombre: "Mis gustos literarios",
      descripcion: "Personaliza tus preferencias",
      ruta: "/gustos-literarios",
      icono: Heart
    },
    {
      nombre: "Mi biblioteca",
      descripcion: "Organiza tus lecturas",
      ruta: "/mis-libros",
      icono: BookOpen
    },
    {
      nombre: "Estadísticas de lectura",
      descripcion: "Conoce tus hábitos literarios",
      ruta: "/estadisticas",
      icono: ChartNoAxesColumn
    }
  ]

  return (
    <>

      <main className="home pb-24 font-mono">

        {/* Presentación del perfil */}
        <span className="text-xs uppercase tracking-widest text-amber-800">
          Tu rincón literario
        </span>

        <h1 className="mt-3 font-serif text-4xl font-medium text-stone-900 sm:text-5xl">
          Mi perfil
        </h1>

        {/* Información provisional del usuario */}
        <section className="mt-8 rounded-xl border border-stone-200 bg-white p-6 text-center">

          {/* Avatar del lector */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 text-amber-800">
            <UserRound size={36} strokeWidth={1.2} />
          </div>

          <h2 className="mt-4 font-serif text-3xl text-stone-900">
            Lector
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-stone-500">
            Una historia a la vez.
          </p>
        </section>

        {/* Resumen de la actividad literaria */}
        <section className="mt-6 grid grid-cols-3 gap-3">

          <div className="rounded-xl border border-stone-200 bg-white p-3 text-center">
            <p className="font-serif text-3xl text-amber-800">
              {biblioteca.length}
            </p>
            <p className="mt-2 text-[10px] text-stone-500">
              Guardados
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-3 text-center">
            <p className="font-serif text-3xl text-amber-800">
              {librosLeyendo}
            </p>
            <p className="mt-2 text-[10px] text-stone-500">
              Leyendo
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-3 text-center">
            <p className="font-serif text-3xl text-amber-800">
              {librosLeidos}
            </p>
            <p className="mt-2 text-[10px] text-stone-500">
              Leídos
            </p>
          </div>

        </section>

        {/* Opciones de navegación del perfil */}
        <section className="mt-8">

          <h2 className="mb-4 font-serif text-2xl text-stone-900">
            Mi espacio
          </h2>

          <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">

            {/* Recorre las opciones y crea un enlace para cada una */}
            {opciones.map((opcion) => {
              const Icono = opcion.icono

              return (
                <Link
                  key={opcion.ruta}
                  to={opcion.ruta}
                  className="flex items-center gap-4 border-b border-stone-100 p-4 no-underline transition-colors last:border-0 hover:bg-stone-50"
                >

                  <Icono
                    size={22}
                    strokeWidth={1.5}
                    className="shrink-0 text-amber-800"
                  />

                  <div className="flex-1">
                    <h3 className="font-serif text-xl text-stone-900">
                      {opcion.nombre}
                    </h3>

                    <p className="mt-1 text-[10px] text-stone-500">
                      {opcion.descripcion}
                    </p>
                  </div>

                  <ChevronRight
                    size={18}
                    className="text-stone-400"
                  />

                </Link>
              )
            })}
          </div>
        </section>

      </main>
    </>
  )
}

export default Perfil
