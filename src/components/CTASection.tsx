import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

const CTASection = () => {
  return (
    <section id="contato" className="py-24">
      <div className="container mx-auto px-4">
        <div className="bg-primary rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-40 h-40 bg-primary-foreground rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-60 h-60 bg-primary-foreground rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Vamos cuidar da sua saúde juntas?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
              Agende sua consulta e dê o primeiro passo para uma vida mais saudável e equilibrada. 
              Estou aqui para te acompanhar nessa jornada. 💚
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="text-base px-8"
              onClick={() => window.open("https://wa.me/5511999999999", "_blank")}
            >
              Agendar pelo WhatsApp
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
          {[
            { icon: Phone, label: "WhatsApp", value: "(11) 99999-9999" },
            { icon: Mail, label: "E-mail", value: "contato@dracamila.com.br" },
            { icon: MapPin, label: "Consultório", value: "São Paulo, SP" },
          ].map((item) => (
            <div key={item.label} className="text-center p-6 rounded-xl bg-card border border-border">
              <item.icon className="h-6 w-6 text-primary mx-auto mb-3" />
              <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
              <p className="font-medium text-foreground text-sm">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
