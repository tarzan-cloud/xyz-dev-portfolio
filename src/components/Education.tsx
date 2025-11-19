import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import secureContent from "@/lib/secureContent";
import UnlockButton from "@/components/UnlockButton";
import { useEffect, useState } from "react";

const Education = () => {
  const [authorized, setAuthorized] = useState<boolean>(secureContent.isAuthorized("view"));
  const [education, setEducation] = useState<any[]>(
    authorized ? secureContent.getSection("education") : secureContent.getPublicPlaceholder("education")
  );

  const certifications = [
    {
      name: "RedHat 7.3 & Oracle 11g DBA Certification",
      issuer: "IT-Professional Institute, Naxal",
      type: "Technical"
    },
    {
      name: "Google Cloud Platform Fundamentals for AWS Professionals",
      issuer: "Coursera",
      type: "Cloud"
    },
    {
      name: "PMP (Project Management Professional) Certification",
      issuer: "Simplilearn",
      type: "Management"
    }
  ];

  useEffect(() => {
    const update = () => {
      const isAuth = secureContent.isAuthorized("view");
      setAuthorized(isAuth);
      setEducation(isAuth ? secureContent.getSection("education") : secureContent.getPublicPlaceholder("education"));
    };
    update();
    window.addEventListener("secureAuthChanged", update);
    return () => window.removeEventListener("secureAuthChanged", update);
  }, []);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Education & Certifications
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {/* Education Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-foreground flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-primary" />
                Education
              </h3>
              {!authorized && <UnlockButton onAuthorized={() => setAuthorized(true)} />}
            </div>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="border-l-4 border-l-primary hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground">{edu.degree}</CardTitle>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <GraduationCap className="w-4 h-4" />
                        {edu.institution}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {edu.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {edu.period}
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Certifications Section */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-3">
              <Award className="w-6 h-6 text-primary" />
              Professional Certifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-0 group">
                  <CardHeader>
                    <div className="flex justify-center mb-3">
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <Award className="w-6 h-6 text-accent" />
                      </div>
                    </div>
                    <CardTitle className="text-sm font-semibold text-foreground leading-tight">
                      {cert.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">{cert.issuer}</p>
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                      {cert.type}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;