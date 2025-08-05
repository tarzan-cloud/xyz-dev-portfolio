import { Card, CardContent } from "@/components/ui/card";
import { Code2, Users, Award, Briefcase } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: <Code2 className="w-8 h-8 text-accent" />,
      title: "15+ Years Experience",
      description: "Extensive expertise in software development and IT operations"
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "Full Stack Specialist",
      description: "5 years focused on modern full-stack development technologies"
    },
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      title: "Cross-Industry",
      description: "Insurance, finance, education, and healthcare solutions"
    },
    {
      icon: <Briefcase className="w-8 h-8 text-accent" />,
      title: "Leadership",
      description: "Project management and team collaboration expertise"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Professional Summary
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="mb-12 border-0 shadow-lg">
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed text-muted-foreground">
                An experienced IT professional with over <span className="text-primary font-semibold">15 years of expertise</span> in software development, 
                project management, and IT operations. For the last five years, I have specialized in <span className="text-primary font-semibold">Full Stack Development</span>, 
                using advanced technologies like Java, Spring Boot, .Net Framework, ReactJS, and Node.js, handling all aspects from 
                development to deployment, and providing ongoing support and maintenance.
              </p>
              <br />
              <p className="text-lg leading-relaxed text-muted-foreground">
                Adept at delivering innovative, scalable, and efficient IT solutions across diverse industries such as 
                <span className="text-primary font-semibold"> insurance, finance, education, and healthcare</span>. Skilled in collaborating with 
                cross-functional teams, leading projects, and optimizing IT infrastructure for enhanced performance and security.
              </p>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 border-0">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {highlight.icon}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{highlight.title}</h3>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;