import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Apple, Baby, Dumbbell, Heart, Leaf, Scale, Sparkles } from "lucide-react";

const services = [
  {
    id: "emagrecimento",
    label: "Emagrecimento",
    icon: Scale,
    title: "Emagrecimento Saudável",
    description: "Chega de dietas restritivas! Vou te ajudar a emagrecer de forma saudável e sustentável, respeitando o seu corpo e a sua rotina.",
    benefits: ["Cardápio personalizado", "Acompanhamento semanal", "Reeducação alimentar", "Lista de compras prática"],
  },
  {
    id: "feminina",
    label: "Saúde da Mulher",
    icon: Sparkles,
    title: "Nutrição para Saúde da Mulher",
    description: "Cuidado nutricional especializado para as diferentes fases da vida da mulher: TPM, menopausa, SOP, endometriose e equilíbrio hormonal.",
    benefits: ["Equilíbrio hormonal", "Saúde intestinal", "Controle de TPM", "Bem-estar emocional"],
  },
  {
    id: "esportiva",
    label: "Esportiva",
    icon: Dumbbell,
    title: "Nutrição Esportiva",
    description: "Potencialize seus treinos com uma alimentação estratégica. Ideal para quem pratica musculação, corrida, crossfit ou qualquer atividade física.",
    benefits: ["Periodização nutricional", "Suplementação orientada", "Pré e pós-treino", "Definição corporal"],
  },
  {
    id: "materno",
    label: "Materno-Infantil",
    icon: Baby,
    title: "Gestantes e Mamães",
    description: "Acompanhamento nutricional acolhedor para gestantes, lactantes e introdução alimentar do bebê. Cuidando de você e do seu pequeno.",
    benefits: ["Nutrição gestacional", "Amamentação saudável", "Introdução alimentar", "Recuperação pós-parto"],
  },
  {
    id: "clinica",
    label: "Clínica",
    icon: Heart,
    title: "Nutrição Clínica",
    description: "Tratamento nutricional para diabetes, hipertensão, intolerâncias, alergias e outras condições. Saúde começa no prato.",
    benefits: ["Avaliação completa", "Exames laboratoriais", "Plano terapêutico", "Acompanhamento contínuo"],
  },
  {
    id: "vegana",
    label: "Plant-Based",
    icon: Leaf,
    title: "Nutrição Plant-Based",
    description: "Planejamento vegetariano e vegano completo, garantindo todos os nutrientes que seu corpo precisa com muito sabor.",
    benefits: ["Adequação nutricional", "Receitas exclusivas", "Substituições inteligentes", "Suplementação segura"],
  },
];

const ServicesSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="servicos" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">Meus Serviços</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            Cuidado nutricional para cada <span className="italic text-primary">fase da sua vida</span>
          </h2>
          <p className="text-muted-foreground">
            Atendimento especializado e humanizado para te ajudar a alcançar seus objetivos de saúde e bem-estar.
          </p>
        </div>

        <Tabs defaultValue="emagrecimento" className="max-w-4xl mx-auto">
          <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent justify-center mb-8">
            {services.map((service) => (
              <TabsTrigger
                key={service.id}
                value={service.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-5 py-2.5 rounded-full border border-border data-[state=active]:border-primary transition-all"
              >
                <service.icon className="h-4 w-4 mr-2" />
                {service.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {services.map((service) => (
            <TabsContent key={service.id} value={service.id}>
              <Card className="border-border bg-card">
                <CardContent className="p-8 sm:p-10">
                  <div className="grid sm:grid-cols-2 gap-8 items-center">
                    <div>
                      <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                        <service.icon className="h-7 w-7 text-primary" />
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-foreground mb-3">{service.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                      <Button onClick={() => scrollTo("contato")}>Quero Saber Mais</Button>
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-foreground mb-4">O que está incluso:</p>
                      {service.benefits.map((benefit) => (
                        <div key={benefit} className="flex items-center gap-3 bg-background rounded-lg p-3">
                          <Apple className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm text-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ServicesSection;
