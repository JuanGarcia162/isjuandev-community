export function Process() {
  return (
    <section className="section container" id="proceso">
      <h2 className="section-title max-w-3xl">Cómo trabajo</h2>
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {[
          'Me cuentas cómo atiendes hoy. Acordamos qué hace falta, cuánto cuesta y cuándo lo entrego.',
          'Te paso una primera versión para que la pruebes en tu celular. Hacemos dos rondas de ajustes.',
          'Publico la web, te entrego los accesos y probamos juntos una consulta de principio a fin.',
        ].map((text, i) => (
          <div key={text} className="step">
            <p className="text-primary border-b border-border mb-5 pb-4">Paso {i + 1}</p>
            <h3 className="font-display text-2xl">{text}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}
