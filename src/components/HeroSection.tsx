import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-nutrition.jpg";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            🌿 Nutrição feminina e personalizada
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight text-foreground">
            Cuide da sua{" "}
            <span className="text-primary italic">saúde</span>{" "}
            com quem entende você
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            Sou a Dra. Camila, nutricionista especializada em saúde da mulher. 
            Juntas, vamos criar um plano alimentar que se encaixa na sua rotina e nos seus objetivos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={() => scrollTo("contato")} className="text-base px-8">
              Agendar Consulta
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollTo("servicos")} className="text-base px-8">
              Conheça meu Trabalho
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={heroImage}
              alt="Dra. Camila - Nutricionista preparando refeição saudável"
              className="w-full h-[400px] lg:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg border border-border hidden lg:block">
            <p className="text-3xl font-heading font-bold text-primary">+500</p>
            <p className="text-sm text-muted-foreground">mulheres atendidas</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
