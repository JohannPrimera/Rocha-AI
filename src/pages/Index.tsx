import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Calendar, 
  Bot, 
  Bell, 
  UserCheck, 
  Building2, 
  Sparkles, 
  Home,
  CheckCircle2,
  Clock,
  Award,
  Shield,
  Instagram,
  Linkedin,
  MessageCircle
} from "lucide-react";
import PricingCard from "@/components/PricingCard";
import FeatureCard from "@/components/FeatureCard";
import TestimonialCard from "@/components/TestimonialCard";
import ContactForm from "@/components/ContactForm";
import Navigation from "@/components/Navigation";
import { AnimatedSection, AnimatedCard, AnimatedText, AnimatedButton } from "@/components/AnimatedComponents";
import { ThemeToggle } from "@/components/ThemeProvider";
import heroImage from "@/assets/hero-bg.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden gradient-hero pt-16">
        <div className="absolute inset-0 opacity-10">
          <img src={heroImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 py-24 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <AnimatedText delay={0.2}>
              <Badge className="gradient-accent text-accent-foreground px-4 py-2 text-sm font-semibold">
                <Sparkles className="h-4 w-4 mr-2 inline" />
                Automatización inteligente
              </Badge>
            </AnimatedText>
            
            <AnimatedText delay={0.4}>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <span className="text-primary">ROCHA AI</span>
                <br />
                <span className="text-foreground">Tu asistente que agenda por ti</span>
              </h1>
            </AnimatedText>
            
            <AnimatedText delay={0.6}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                "Tu correo y calendario, ahora trabajan solos."
              </p>
            </AnimatedText>
            
            <AnimatedSection delay={0.8}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <AnimatedButton className="bg-primary text-primary-foreground shadow-glow text-lg px-8 py-4">
                  Probar gratis 7 días
                </AnimatedButton>
                <AnimatedButton 
                  className="text-lg px-8 py-4 border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                  variant="outline"
                >
                  Solicitar demo
                </AnimatedButton>
              </div>
            </AnimatedSection>
            
            <AnimatedText delay={1.0}>
              <p className="text-sm text-muted-foreground">
                Sin tarjeta • Sin compromiso • Configuración en 2 minutos
              </p>
            </AnimatedText>
          </div>
        </div>
      </section>

      {/* AI Feature Section */}
      <section id="features" className="py-20 container mx-auto px-4">
        <AnimatedSection delay={0.2}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">
              Deja que la IA <span className="text-accent">coordine por ti</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              ¿Recibes demasiados correos preguntando por citas o reuniones?
              ROCHA AI responde automáticamente, propone horarios y agenda directamente en tu Google Calendar.
              Así ahorras tiempo y nunca más olvidas una reunión.
            </p>
          </div>
        </AnimatedSection>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <AnimatedSection delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Cómo funciona
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <AnimatedCard delay={0.3}>
              <FeatureCard
                icon={Mail}
                step="1"
                title="Conecta tu correo y calendario"
                description="Vincula tu Gmail y Google Calendar en menos de 2 minutos."
              />
            </AnimatedCard>
            <AnimatedCard delay={0.4}>
              <FeatureCard
                icon={Bot}
                step="2"
                title="El bot lee y responde por ti"
                description="Detecta mensajes de clientes o socios y responde con opciones automáticas."
              />
            </AnimatedCard>
            <AnimatedCard delay={0.5}>
              <FeatureCard
                icon={Calendar}
                step="3"
                title="Agenda automáticamente"
                description="Crea el evento en tu Google Calendar y envía la confirmación a ambas partes."
              />
            </AnimatedCard>
            <AnimatedCard delay={0.6}>
              <FeatureCard
                icon={Bell}
                step="4"
                title="Recordatorios automáticos"
                description="El cliente recibe un email con la cita y tú ves todo sincronizado."
              />
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Ideal For */}
      <section className="py-20 container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Ideal para
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { icon: UserCheck, title: "Coaches y consultores" },
            { icon: Building2, title: "Agentes inmobiliarios" },
            { icon: Sparkles, title: "Spas y clínicas estéticas" },
            { icon: Mail, title: "Asistentes o equipos de ventas" },
            { icon: Home, title: "Dueños de pequeños negocios" },
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-4 p-6 rounded-lg shadow-card hover:shadow-glow transition-smooth bg-card">
              <div className="bg-primary p-3 rounded-xl">
                <item.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg">{item.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Lo que ganas
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Clock, title: "Ahorra hasta 10 horas por semana" },
              { icon: CheckCircle2, title: "Citas sin errores ni olvidos" },
              { icon: Award, title: "Imagen profesional (respuestas inmediatas)" },
              { icon: Calendar, title: "100% integrado con Google" },
              { icon: Sparkles, title: "Sin instalar nada complicado" },
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 p-6 rounded-lg shadow-card bg-card">
                <div className="bg-accent p-2 rounded-lg shrink-0">
                  <benefit.icon className="h-5 w-5 text-accent-foreground" />
                </div>
                <p className="font-medium">{benefit.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Planes y precios
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          Prueba gratis 7 días — sin tarjeta, sin compromiso
        </p>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <PricingCard
            name="Starter"
            price="49"
            description="Perfecto para empezar"
            features={[
              "Agenda automática",
              "Integración Gmail + Google Calendar",
              "Respuestas personalizadas",
              "Soporte básico"
            ]}
          />
          <PricingCard
            name="Pro"
            price="99"
            description="Para profesionales exigentes"
            features={[
              "Personalización avanzada",
              "Integración con múltiples correos",
              "Recordatorios inteligentes",
              "Reportes de productividad",
              "Soporte prioritario"
            ]}
            isPopular
          />
        </div>
      </section>

      {/* Security */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-6">
          <div className="bg-primary p-4 rounded-full w-20 h-20 mx-auto flex items-center justify-center">
            <Shield className="h-10 w-10 text-primary-foreground" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">
            Seguridad y privacidad
          </h2>
          <p className="text-lg text-muted-foreground">
            ROCHA AI usa conexión directa con Google OAuth (sin guardar contraseñas).
            Tus correos y datos están encriptados y solo tú tienes acceso.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Testimonios
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <TestimonialCard
            quote="Desde que uso Rocha AI ya no pierdo citas con mis clientes. Todo se agenda solo."
            author="Ana"
            role="Agente inmobiliaria"
          />
          <TestimonialCard
            quote="Antes perdía media hora diaria respondiendo correos. Ahora mi calendario se llena solo."
            author="Carlos"
            role="Coach de ventas"
          />
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <AnimatedSection delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Solicita tu demo
            </h2>
            <p className="text-center text-muted-foreground mb-16 text-lg">
              Completa el formulario y te contactaremos para agendar una demostración personalizada
            </p>
          </AnimatedSection>
          <AnimatedCard delay={0.4}>
            <ContactForm />
          </AnimatedCard>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 text-center space-y-8">
          <AnimatedText delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold">
              Comienza hoy
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.4}>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ahorra tiempo. Responde más rápido. Agenda sin pensar.
            </p>
          </AnimatedText>
          <AnimatedSection delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AnimatedButton className="bg-primary text-primary-foreground shadow-glow text-lg px-8 py-4">
                Probar gratis 7 días
              </AnimatedButton>
              <AnimatedButton 
                className="text-lg px-8 py-4 border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                variant="outline"
              >
                Solicitar demo
              </AnimatedButton>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-primary mb-2">
                ROCHA AI
              </h3>
              <p className="text-muted-foreground">Automatiza tu bandeja de entrada.</p>
              <p className="text-sm text-muted-foreground mt-2">© 2025 Rocha AI</p>
            </div>
            <div className="space-y-2 text-center md:text-right">
              <p className="text-sm text-muted-foreground">
                📧 contacto@rochainnovations.com
              </p>
              <div className="flex gap-4 justify-center md:justify-end items-center">
                <ThemeToggle />
                <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
