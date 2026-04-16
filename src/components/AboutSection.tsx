import { Button } from "@/components/ui/button";
import { Award, BookOpen, GraduationCap, Users } from "lucide-react";
import aboutImage from "@/assets/about-nutritionist.jpg";

const stats = [
  { icon: Users, value: "+500", label: "Pacientes atendidas" },
  { icon: Award, value: "10+", label: "Anos de experiência" },
  { icon: GraduationCap, value: "3", label: "Especializações" },
  { icon: BookOpen, value: "50+", label: "Cursos e formações" },
];

const AboutSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="sobre" className="py-24 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={aboutImage}
                alt="Nutricionista Dra. Camila - especialista em nutrição funcional"
                className="w-full h-[500px] object-cover"
                loading="lazy"
                width={800}
                height={1024}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg hidden lg:block">
              <p className="text-3xl font-heading font-bold">CRN-3</p>
              <p className="text-sm opacity-80">12345/P</p>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-primary font-medium text-sm uppercase tracking-wider">Sobre Mim</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">
              Olá, eu sou a <span className="italic text-primary">Dra. Camila</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Sou nutricionista formada pela Universidade de São Paulo (USP), com especialização em Nutrição Funcional
              e Nutrição Esportiva. Há mais de 10 anos ajudo mulheres a transformarem sua relação com a comida,
              alcançando saúde e bem-estar de forma leve e prazerosa.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Acredito que cada mulher é única e merece um plano alimentar que respeite seu corpo, sua rotina e seus
              objetivos. Minha abordagem é acolhedora, sem julgamentos e focada em resultados reais e duradouros.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-background border border-border">
                  <stat.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                  <p className="text-xl font-heading font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <Button onClick={() => scrollTo("contato")} size="lg" className="mt-4">
              Agende sua Consulta
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
