'use client'

import { useState } from 'react'
import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Zap, 
  Mail, 
  Globe 
} from 'lucide-react'
import { WhatsAppIcon } from '@/components/platform-icons'
import { SITE_CONFIG } from '@/lib/config'

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    service: 'Pack Crecimiento Completo: Web + Asistente WhatsApp ($1.990.000 COP / ~$603 USD ref.)',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Preparar mensaje para WhatsApp si el usuario quiere enviarlo directamente:
    const whatsappMsg = `¡Hola Juan! Soy ${formData.name}. Me interesa la solución: ${formData.service}. Web actual: ${formData.website || 'No tengo'}. Detalle: ${formData.message}`
    window.open(SITE_CONFIG.getWhatsAppUrl(whatsappMsg), '_blank')
    setFormSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <section className="section" id="contacto" data-line="contacto">
        <div className="container mx-auto">
          <h1 className="section-title">Cuéntame de tu negocio.</h1>
          <p className="section-lead mb-12">
            ¿Llegan visitas pero nadie escribe, o pierdes horas respondiendo WhatsApp a mano? Cuéntame qué pasa y te respondo yo, normalmente en menos de 2 horas, con un diagnóstico y un plan claro.
          </p>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Formulario Comercial */}
            <div className="lg:col-span-7">
              <div>
                <div className="rounded-[20px] bg-card p-6 md:p-9">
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
                      <Button asChild className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold">
                        <a href={SITE_CONFIG.getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                          <WhatsAppIcon className="h-4 w-4" />
                          Abrir WhatsApp
                        </a>
                      </Button>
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
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-sm font-semibold text-foreground">
                            Tu WhatsApp *
                          </Label>
                          <Input 
                            id="phone" 
                            required 
                            type="tel"
                            placeholder="Ej. +57 310 123 4567"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                            Tu correo *
                          </Label>
                          <Input 
                            id="email" 
                            required 
                            type="email" 
                            placeholder="tu@negocio.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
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
                            onChange={(e) => setFormData({...formData, website: e.target.value})}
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
                          onChange={(e) => setFormData({...formData, service: e.target.value})}
                        >
                          <option value="Pack Crecimiento Completo: Web + Asistente WhatsApp ($1.990.000 COP / ~$603 USD ref.)">Pack Crecimiento Completo: Web + Asistente WhatsApp ($1.990.000 COP / ~$603 USD ref.) [Recomendado]</option>
                          <option value="Web Express (Desde $290.000 COP + $69.000 COP/mes)">Web Express (Desde $290.000 COP + $69.000 COP/mes)</option>
                          <option value="Tu Nueva Web para Vender (Desde $690.000 COP + $69.000 COP/mes)">Tu Nueva Web para Vender (Desde $690.000 COP + $69.000 COP/mes)</option>
                          <option value="Asistente Automático de WhatsApp (Instalación $490.000 COP / ~$148 USD ref. + $149.000 COP/mes)">Asistente Automático de WhatsApp (Instalación $490.000 COP / ~$148 USD ref. + $149.000 COP/mes)</option>
                          <option value="Sistema a Medida / Pasarelas / CRM (Desde $2.800.000 COP / ~$848 USD ref.)">Sistema a Medida / Pasarelas / CRM (Desde $2.800.000 COP / ~$848 USD ref.)</option>
                          <option value="Auditoría de Proceso Gratuita (90s)">Solo Auditoría de Proceso en Video (90s)</option>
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
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full h-auto min-h-[52px] gap-2 rounded-full bg-primary text-primary-foreground text-base font-semibold mt-4">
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
                <div className="rounded-[20px] bg-secondary p-7 text-secondary-foreground">
                  <div className="flex items-center gap-3 mb-4">
                    <div>
                      <h3 className="font-display font-bold text-lg text-foreground">
                        ¿Prefieres respuesta inmediata?
                      </h3>
                      <p className="text-sm text-secondary-foreground/80">
                        Escríbeme por WhatsApp, sin formularios
                      </p>
                    </div>
                  </div>

                  <p className="text-secondary-foreground/80 leading-relaxed mb-6">
                    Si tienes prisa o quieres hacerme una pregunta puntual sobre tu caso, 
                    mi WhatsApp directo es el canal más rápido.
                  </p>

                  <Button size="lg" className="w-full h-auto min-h-[52px] gap-2 bg-foreground hover:bg-foreground/90 text-background rounded-full font-semibold" asChild>
                    <a href={SITE_CONFIG.getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-5 w-5" />
                      Escribirme por WhatsApp
                    </a>
                  </Button>
                </div>
              </div>

              {/* Garantías y Confianza */}
              <div>
                <div className="rounded-[20px] border border-border p-7 space-y-5">
                  <p className="font-display text-lg font-bold">
                    Cómo trabajo
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <b className="text-foreground block">Entrega en 2 a 7 días</b>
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
                          El resto lo pagas cuando todo está funcionando. La Web Express se paga completa al inicio.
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
                    <p>También por correo: <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-primary underline underline-offset-4">{SITE_CONFIG.email}</a></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
