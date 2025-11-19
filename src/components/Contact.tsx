import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, ExternalLink, Download, Calendar } from "lucide-react";
import secureContent from "@/lib/secureContent";
import UnlockButton from "@/components/UnlockButton";
import { useEffect, useState } from "react";

const Contact = () => {
  const [authorized, setAuthorized] = useState<boolean>(secureContent.isAuthorized("view"));
  const [canDownload, setCanDownload] = useState<boolean>(secureContent.isAuthorized("download"));
  const [contactInfo, setContactInfo] = useState<any>(
    authorized ? secureContent.getSection("contact") : secureContent.getPublicPlaceholder("contact")
  );

  useEffect(() => {
    const update = () => {
      const isAuth = secureContent.isAuthorized("view");
      setAuthorized(isAuth);
      setContactInfo(isAuth ? secureContent.getSection("contact") : secureContent.getPublicPlaceholder("contact"));
      setCanDownload(secureContent.isAuthorized("download"));
    };
    update();
    window.addEventListener("secureAuthChanged", update);
    return () => window.removeEventListener("secureAuthChanged", update);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-secondary to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to bring your next project to life? Let's discuss how my expertise can help your organization succeed.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {/* Visa Status Banner */}
          <Card className="mb-12 border-accent/20 bg-accent/5">
            <CardContent className="text-center py-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Calendar className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-semibold text-foreground">Availability Status</h3>
              </div>
              <p className="text-lg text-accent font-medium mb-2">🔍 Visa Sponsor Required</p>
              <p className="text-muted-foreground">
                Currently seeking opportunities that provide visa sponsorship for international positions.
              </p>
            </CardContent>
          </Card>
          
          {/* Contact Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: <Phone className="w-6 h-6 text-accent" />,
                label: "Phone",
                value: contactInfo.phone,
                href: contactInfo.phone ? `tel:${contactInfo.phone.replace(/[^0-9+]/g,"")}` : null
              },
              {
                icon: <Mail className="w-6 h-6 text-accent" />,
                label: "Email",
                value: contactInfo.email,
                href: contactInfo.email ? `mailto:${contactInfo.email}` : null
              },
              {
                icon: <MapPin className="w-6 h-6 text-accent" />,
                label: "Location",
                value: contactInfo.location,
                href: null
              },
              {
                icon: <ExternalLink className="w-6 h-6 text-accent" />,
                label: "LinkedIn",
                value: contactInfo.linkedin,
                href: contactInfo.linkedin || "#"
              }
            ].map((info, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-0 group">
                <CardHeader>
                  <div className="flex justify-center mb-3">
                    <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      {info.icon}
                    </div>
                  </div>
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {info.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {info.href ? (
                    <a 
                      href={info.href} 
                      className="text-foreground hover:text-primary transition-colors font-medium"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-foreground font-medium">{info.value}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Action Buttons */}
          <div className="text-center">
            <Card className="inline-block border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-6">Ready to Connect?</h3>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="bg-primary hover:bg-primary-hover">
                      <Mail className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                    {canDownload ? (
                      <Button 
                        size="lg" 
                        variant="outline"
                        asChild
                      >
                        <a href="/resume.pdf" download="XYZ_Resume_IT_Engineer_FullStack_Developer.pdf">
                          <Download className="w-5 h-5 mr-2" />
                          Download Resume
                        </a>
                      </Button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <Button size="lg" variant="outline" disabled>
                          <Download className="w-5 h-5 mr-2" />
                          Download Resume
                        </Button>
                        {!authorized && <UnlockButton onAuthorized={() => {}} permission="download" />}
                      </div>
                    )}
                    <Button size="lg" variant="secondary">
                      <ExternalLink className="w-5 h-5 mr-2" />
                      View LinkedIn
                    </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;