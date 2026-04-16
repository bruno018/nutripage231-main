import { Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10 bg-card/50">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-heading text-xl font-bold text-primary">
          Dra. Camila<span className="text-accent"> Nutri</span>
        </p>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Dra. Camila Nutricionista. Todos os direitos reservados.
        </p>
        <div className="flex gap-4">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
            <Instagram className="h-5 w-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook">
            <Facebook className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
