
import { Link } from "react-router-dom"
import { BookOpen } from "lucide-react"
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

import { obtenerBiblioteca } from "../services/BibliotecaService"
import calcularEstadisticas from "../services/EstadisticasServices"



// Componente que muestra las estadísticas de lectura
const Estadisticas = () => {

  // Recupera los libros guardados en la biblioteca personal
  const biblioteca = obtenerBiblioteca()

  // Calcula las estadísticas mediante el servicio
  const estadisticas = calcularEstadisticas(biblioteca)

  // Define los indicadores principales
  const indicadores = [
    {
      nombre: "Libros guardados",
      cantidad: estadisticas.totalLibros
    },
    {
      nombre: "Libros leídos",
      cantidad: estadisticas.leidos
    },
    {
      nombre: "Leyendo",
      cantidad: estadisticas.leyendo
    },
    {
      nombre: "Quiero leer",
      cantidad: estadisticas.pendientes
    }
  ]

  // Datos utilizados para el gráfico circular
  const datosProgreso = [
    {
      nombre: "Leídos",
      cantidad: estadisticas.leidos
    },
    {
      nombre: "Por terminar",
      cantidad: estadisticas.totalLibros - estadisticas.leidos
    }
  ]

  // Colores utilizados en el gráfico circular
  const colores = ["#92400e", "#e7e5e4"]

  return (
    <>

      <main className="home pb-24 font-mono">

        {/* Presentación de la pantalla */}
        <div className="mb-8">
          <Link
            to="/perfil"
            className="text-xs text-amber-800 hover:underline"
          >
            ← Volver al perfil
          </Link>

          <p className="mt-6 text-xs uppercase tracking-widest text-amber-800">
            Tu viaje literario
          </p>

          <h1 className="mt-3 font-serif text-4xl font-medium text-stone-900 sm:text-5xl">
            Estadísticas de lectura
          </h1>

          <p className="mt-3 text-xs leading-relaxed text-stone-600">
            Cada lectura cuenta una historia.
          </p>
        </div>

        {/* Indicadores principales */}
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">

          {indicadores.map((indicador) => (
            <div
              key={indicador.nombre}
              className="rounded-xl border border-stone-200 bg-white p-5"
            >
              <p className="font-serif text-4xl text-amber-800">
                {indicador.cantidad}
              </p>

              <p className="mt-2 text-xs text-stone-600">
                {indicador.nombre}
              </p>
            </div>
          ))}
        </section>

        {/* Contenedor de las visualizaciones */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Gráfico circular del progreso lector */}
          <section className="rounded-xl border border-stone-200 bg-white p-6">

            <h2 className="font-serif text-2xl text-stone-900">
              Mi progreso lector
            </h2>

            {estadisticas.totalLibros > 0 ? (
              <>
                <div className="relative mt-4 h-64">

                  {/* Gráfico adaptable al tamaño de la pantalla */}
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={datosProgreso}
                        dataKey="cantidad"
                        nameKey="nombre"
                        innerRadius={65}
                        outerRadius={90}
                        startAngle={90}
                        endAngle={-270}
                        stroke="none"
                      >
                        {datosProgreso.map((dato, index) => (
                          <Cell
                            key={dato.nombre}
                            fill={colores[index]}
                          />
                        ))}
                      </Pie>

                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>

                  {/* Porcentaje ubicado en el centro del gráfico */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <p className="font-serif text-4xl text-stone-900">
                      {estadisticas.porcentajeLeidos}%
                    </p>

                    <p className="mt-1 text-[10px] uppercase text-stone-500">
                      Completado
                    </p>
                  </div>
                </div>

                <p className="text-center text-xs leading-relaxed text-stone-500">
                  Has terminado {estadisticas.leidos} de tus{" "}
                  {estadisticas.totalLibros} libros guardados.
                </p>
              </>
            ) : (
              <p className="mt-8 text-center text-xs text-stone-500">
                Agrega libros a tu biblioteca para conocer tu progreso.
              </p>
            )}
          </section>

          {/* Gráfico de libros leídos por género */}
          <section className="rounded-xl border border-stone-200 bg-white p-6">

            <h2 className="font-serif text-2xl text-stone-900">
              Mis géneros más leídos
            </h2>

            {estadisticas.generosLeidos.length > 0 ? (
              <>
                <div className="mt-5 h-64">

                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={estadisticas.generosLeidos}
                      layout="vertical"
                      margin={{ left: 10, right: 15 }}
                    >

                      {/* Eje numérico con la cantidad de libros */}
                      <XAxis
                        type="number"
                        allowDecimals={false}
                        tick={{ fontSize: 11 }}
                      />

                      {/* Eje que muestra los géneros literarios */}
                      <YAxis
                        type="category"
                        dataKey="genero"
                        width={100}
                        tick={{ fontSize: 10 }}
                      />

                      <Tooltip />

                      {/* Barras que representan los libros leídos */}
                      <Bar
                        dataKey="cantidad"
                        name="Libros leídos"
                        fill="#92400e"
                        radius={[0, 4, 4, 0]}
                      />

                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Género con mayor cantidad de libros leídos */}
                <div className="mt-4 flex items-center gap-4 border-t border-stone-200 pt-5">

                  <BookOpen
                    size={28}
                    strokeWidth={1.5}
                    className="text-amber-800"
                  />

                  <div>
                    <p className="text-xs text-stone-500">
                      Tu género más leído
                    </p>

                    <p className="mt-1 font-serif text-2xl text-stone-900">
                      {estadisticas.generoMasLeido}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <p className="mt-8 text-center text-xs leading-relaxed text-stone-500">
                Marca algunos libros como leídos para descubrir
                cuáles son tus géneros más frecuentes.
              </p>
            )}
          </section>

        </div>
      </main>
    </>
  )
}

export default Estadisticas
