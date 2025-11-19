import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, MapPin, Calendar } from "lucide-react";
import secureContent from "@/lib/secureContent";
import UnlockButton from "@/components/UnlockButton";
import { useEffect, useState } from "react";

const Experience = () => {
  const [authorized, setAuthorized] = useState<boolean>(secureContent.isAuthorized("view"));
  const [experiences, setExperiences] = useState<any[]>(
    authorized ? secureContent.getSection("experiences") : secureContent.getPublicPlaceholder("experiences")
  );

  useEffect(() => {
    const update = () => {
      const isAuth = secureContent.isAuthorized("view");
      setAuthorized(isAuth);
      setExperiences(isAuth ? secureContent.getSection("experiences") : secureContent.getPublicPlaceholder("experiences"));
    };
    update();
    window.addEventListener("secureAuthChanged", update);
    return () => window.removeEventListener("secureAuthChanged", update);
  }, []);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Professional Experience
            </h2>
            {!authorized && <UnlockButton onAuthorized={() => setAuthorized(true)} />}
          </div>
          <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className={`relative border-l-4 ${exp.current ? 'border-l-accent shadow-lg' : 'border-l-primary'} hover:shadow-lg transition-all duration-300`}>
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl text-foreground flex items-center gap-2">
                      <Building className="w-5 h-5 text-primary" />
                      {exp.company}
                      {exp.current && <Badge variant="secondary" className="bg-accent text-accent-foreground">Current</Badge>}
                    </CardTitle>
                    <p className="text-lg font-semibold text-primary mt-1">{exp.position}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;