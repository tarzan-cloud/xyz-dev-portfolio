import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import secureContent from "@/lib/secureContent";
import UnlockButton from "@/components/UnlockButton";
import { useEffect, useState } from "react";

const Hero = () => {
  const [authorized, setAuthorized] = useState<boolean>(secureContent.isAuthorized("view"));
  const [contacts, setContacts] = useState<any>(
    authorized ? secureContent.getSection("heroContacts") : secureContent.getPublicPlaceholder("heroContacts")
  );

  useEffect(() => {
    const update = () => {
      const isAuth = secureContent.isAuthorized("view");
      setAuthorized(isAuth);
      setContacts(isAuth ? secureContent.getSection("heroContacts") : secureContent.getPublicPlaceholder("heroContacts"));
    };
    update();
    window.addEventListener("secureAuthChanged", update);
    return () => window.removeEventListener("secureAuthChanged", update);
  }, []);
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-primary/90"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-primary-foreground px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="block">IT Engineer &</span>
            <span className="block text-accent">Full Stack Developer</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-primary-foreground/90 max-w-2xl mx-auto">
            15+ years of expertise in software development, project management, and IT operations
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm sm:text-base text-primary-foreground/80 items-center">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{contacts.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{contacts.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>{contacts.email}</span>
            </div>
            {!authorized && <div className="ml-2"><UnlockButton onAuthorized={() => setAuthorized(true)} /></div>}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              <Mail className="w-4 h-4 mr-2" />
              Contact Me
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <ExternalLink className="w-4 h-4 mr-2" />
              LinkedIn Profile
            </Button>
          </div>
          
          <div className="inline-block bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-4 py-2 text-sm">
            <span className="text-accent font-medium">🔍 Visa Sponsor Required</span>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-primary-foreground/60">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-foreground/60 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary-foreground/60 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
