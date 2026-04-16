import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "Como funciona a primeira consulta?",
    answer: "Na primeira consulta, faço uma avaliação completa do seu histórico de saúde, hábitos alimentares, rotina e objetivos. É um momento de escuta e acolhimento. Com base nessas informações, elaboro um plano nutricional totalmente personalizado para você.",
  },
  {
    question: "A consulta pode ser online?",
    answer: "Sim! Ofereço atendimento presencial e online por videochamada, com a mesma qualidade e atenção. A teleconsulta é ideal para quem tem uma rotina agitada ou mora em outra cidade.",
  },
  {
    question: "Quanto tempo dura o acompanhamento?",
    answer: "O acompanhamento é contínuo e personalizado. Geralmente, recomendo um mínimo de 3 meses para resultados consistentes, com retornos quinzenais ou mensais conforme a sua necessidade.",
  },
  {
    question: "Você atende gestantes e lactantes?",
    answer: "Sim! Tenho especialização em nutrição materno-infantil e adoro acompanhar mamães nessa fase tão especial. Cuido da alimentação na gestação, amamentação e também faço orientação de introdução alimentar do bebê.",
  },
  {
    question: "Preciso fazer exames antes da consulta?",
    answer: "Não é obrigatório, mas se você tiver exames recentes (até 6 meses), traga-os na primeira consulta. Caso necessário, solicito exames específicos durante o acompanhamento para personalizar ainda mais o seu plano.",
  },
  {
    question: "Você trabalha com dietas restritivas?",
    answer: "Não! Minha abordagem é baseada em reeducação alimentar, sem restrições extremas. Acredito que comer bem deve ser prazeroso. Monto cardápios flexíveis que se encaixam na sua rotina e preferências.",
  },
  {
    question: "Vocês atendem por convênio?",
    answer: "Sim, trabalho com os principais convênios de saúde. Entre em contato para verificar se o seu plano está na lista de conveniados.",
  },
  {
    question: "Qual a diferença da nutrição funcional?",
    answer: "A nutrição funcional vai além da contagem de calorias. Ela investiga as causas dos desequilíbrios no seu organismo — como inflamação, problemas intestinais e hormonais — e usa a alimentação como ferramenta de tratamento.",
  },
];

const FAQSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="faq" className="py-24 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">Perguntas Frequentes</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            Tire suas <span className="italic text-primary">dúvidas</span>
          </h2>
          <p className="text-muted-foreground">
            Reunimos as perguntas mais comuns para ajudar você a conhecer melhor meu trabalho.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background rounded-xl px-6 border border-border"
              >
                <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Ainda tem dúvidas? Vamos conversar!</p>
            <Button onClick={() => scrollTo("contato")} variant="outline" size="lg">
              Fale Comigo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
