'use client'

import { track } from '@vercel/analytics'
import { useState } from 'react'
import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { CheckCircle2, Clock, ShieldCheck, Zap, Mail, Globe } from 'lucide-react'
import { WhatsAppIcon } from '@/components/platform-icons'
import { SITE_CONFIG } from '@/lib/config'
import { packages, extras, formatCopShort } from '@/lib/data/pricing'

const SERVICE_OPTIONS = [
  ...packages.map(
    (p) =>
      `${p.name} (${formatCopShort(p.setup)}${p.monthly ? ' + ' + formatCopShort(p.monthly) + '/mes' : ''})`,
  ),
  ...extras.map(([name, price]) => `${name} (${price})`),
  'Solo la auditoría gratis en video (90 s)',
]

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    website: '',
    service: SERVICE_OPTIONS[0],
    message: '',
  })

  const whatsappMsg = `¡Hola Juan! Soy ${formData.name}. Me interesa la solución: ${formData.service}. Web actual: ${formData.website || 'No tengo'}. Detalle: ${formData.message}`

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    track('whatsapp_click', { section: 'form', page: '/contact' })
    window.open(SITE_CONFIG.getWhatsAppUrl(whatsappMsg), '_blank', 'noopener,noreferrer')
    setFormSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main id="contenido" tabIndex={-1}>
        <section className="section" id="contacto" data-line="contacto">
          <div className="container mx-auto">
            <h1 className="section-title">Cuéntame de tu negocio.</h1>
            <p className="section-lead mb-12">
              ¿Llegan visitas pero nadie escribe, o pierdes horas respondiendo WhatsApp a mano? Cuéntame qué
              pasa y te respondo yo, normalmente en menos de 2 horas, con un diagnóstico y un plan claro.
            </p>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Formulario Comercial */}
              <div className="lg:col-span-7">
                <div>
                  <div className="rounded-[1.25rem] bg-card p-6 md:p-9">
                    <div className="flex items-center gap-3 mb-6">
                      <div>
                        <h2 className="font-display font-bold text-xl text-foreground">
                          Pide tu diagnóstico
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          Al enviarlo se abre WhatsApp con tu mensaje listo. Te respondo con una estimación.
                        </p>
                      </div>
                    </div>

                    {formSubmitted ? (
                      <div className="p-6 rounded-xl border border-primary/30 bg-primary/10 text-center my-6">
                        <CheckCircle2 className="h-10 w-10 text-primary mx-auto mb-3" />
                        <h3 className="font-display font-bold text-lg text-foreground mb-1">
                          Tu mensaje está listo
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Abrimos WhatsApp con tu mensaje. Si no se abrió, usa este botón:
                        </p>
                        <Button
                          asChild
                          className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold"
                        >
                          <a
                            href={SITE_CONFIG.getWhatsAppUrl(whatsappMsg)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <WhatsAppIcon className="h-4 w-4" />
                            Abrir WhatsApp
                          </a>
                        </Button>
                        <button
                          type="button"
                          onClick={() => setFormSubmitted(false)}
                          className="block mx-auto mt-4 underline"
                        >
                          Editar mensaje
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name" className="text-sm font-semibold text-foreground">
                              Tu nombre o el de tu negocio *
                            </Label>
                            <Input
                              id="name"
                              required
                              placeholder="Ej. Juan Pérez / OdontoPlus"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="website" className="text-sm font-semibold text-foreground">
                              Tu web o Instagram (opcional)
                            </Label>
                            <Input
                              id="website"
                              placeholder="https://minegocio.com"
                              value={formData.website}
                              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="service" className="text-sm font-semibold text-foreground">
                            ¿Qué solución te interesa? *
                          </Label>
                          <select
                            id="service"
                            className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          >
                            {SERVICE_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message" className="text-sm font-semibold text-foreground">
                            ¿Qué te está costando clientes hoy? *
                          </Label>
                          <Textarea
                            id="message"
                            required
                            placeholder="Ej. Llegan visitas pero nadie escribe, o pierdo muchos clientes que preguntan por WhatsApp los fines de semana..."
                            rows={4}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          />
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          className="w-full h-auto min-h-[3.25rem] gap-2 rounded-lg bg-primary text-primary-foreground text-base font-semibold mt-4"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Enviar por WhatsApp
                        </Button>
                      </form>
                    )}
                  </div>
                </div>
              </div>

              {/* Sidebar de Contacto Rápido & Garantías */}
              <div className="lg:col-span-5 space-y-6">
                {/* WhatsApp Direct Card */}
                <div>
                  <div className="rounded-[1.25rem] bg-primary p-7 text-primary-foreground">
                    <div className="flex items-center gap-3 mb-4">
                      <div>
                        <h3 className="font-display font-bold text-lg text-primary-foreground">
                          ¿Prefieres respuesta inmediata?
                        </h3>
                        <p className="text-sm text-primary-foreground/80">
                          Escríbeme por WhatsApp, sin formularios
                        </p>
                      </div>
                    </div>

                    <p className="text-primary-foreground/80 leading-relaxed mb-6">
                      Si tienes prisa o quieres hacerme una pregunta puntual sobre tu caso, mi WhatsApp
                      directo es el canal más rápido.
                    </p>

                    <Button
                      size="lg"
                      className="w-full h-auto min-h-[3.25rem] gap-2 bg-background hover:bg-background/90 text-foreground rounded-lg font-semibold"
                      asChild
                    >
                      <a href={SITE_CONFIG.getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon className="h-5 w-5" />
                        Escribirme por WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Garantías y Confianza */}
                <div>
                  <div className="rounded-[1.25rem] border border-border p-7 space-y-5">
                    <p className="font-display text-lg font-bold">Cómo trabajo</p>

                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <div>
                          <b className="text-foreground block">Entrega según el alcance</b>
                          <span className="text-sm text-muted-foreground">
                            Sin meses de espera ni reuniones de relleno.
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <div>
                          <b className="text-foreground block">Pagas 50% al empezar y 50% al final</b>
                          <span className="text-sm text-muted-foreground">
                            El resto lo pagas cuando todo está funcionando.
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Zap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <div>
                          <b className="text-foreground block">Lo hago yo, de principio a fin</b>
                          <span className="text-sm text-muted-foreground">
                            Más de 8 años de experiencia, trato directo y soporte después de entregar.
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border text-sm text-muted-foreground">
                      <p>
                        También por correo:{' '}
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="font-semibold text-primary underline underline-offset-4"
                        >
                          {SITE_CONFIG.email}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
