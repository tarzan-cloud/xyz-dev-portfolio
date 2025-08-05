import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Globe, Server, Cloud, Wrench } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code2 className="w-6 h-6 text-accent" />,
      skills: ["Java", "C#", "PHP", "Python", "VB.Net", "Visual Basic 6.0", "VC++", "C", "C++", "Delphi", "Fortran"]
    },
    {
      title: "Web Technologies",
      icon: <Globe className="w-6 h-6 text-accent" />,
      skills: ["JavaScript", "ReactJS", "Angular", "jQuery", "Ajax", "HTML", "CSS", "Bootstrap", "Thymeleaf"]
    },
    {
      title: "Backend & Frameworks",
      icon: <Server className="w-6 h-6 text-accent" />,
      skills: ["Spring Boot", "ASP.NET", ".Net Framework", "Node.js", "Thymeleaf"]
    },
    {
      title: "Databases",
      icon: <Database className="w-6 h-6 text-accent" />,
      skills: ["Oracle", "PostgreSQL", "MySQL", "SQL Server", "Oracle 11g"]
    },
    {
      title: "DevOps & Cloud",
      icon: <Cloud className="w-6 h-6 text-accent" />,
      skills: ["Docker", "Kubernetes", "Git", "Jenkins", "CI/CD", "SonarQube", "AWS", "Google GCP", "Rocky Linux 9.3"]
    },
    {
      title: "Other Skills",
      icon: <Wrench className="w-6 h-6 text-accent" />,
      skills: ["Project Management", "System Design", "IT Infrastructure", "Requirement Analysis", "DevOps"]
    }
  ];

  const coreSkills = [
    "Full Stack Development",
    "Java Spring Boot",
    "ReactJS",
    ".NET Framework",
    "Project Management",
    "IT Infrastructure"
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-secondary to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
        </div>
        
        {/* Core Skills Highlight */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="border-0 shadow-lg bg-gradient-to-r from-primary/5 to-accent/5">
            <CardHeader className="text-center">
              <CardTitle className="text-xl text-foreground">Core Expertise</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap justify-center gap-3">
                {coreSkills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="bg-primary text-primary-foreground px-4 py-2 text-sm hover:bg-primary-hover transition-colors">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Detailed Skills Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 group">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground group-hover:text-primary transition-colors">
                  {category.icon}
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="outline" className="text-xs hover:bg-accent hover:text-accent-foreground transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Languages */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card className="border-0 shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-xl text-foreground">Languages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="font-semibold text-foreground">English</p>
                  <p className="text-sm text-muted-foreground">Fluent</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Japanese</p>
                  <p className="text-sm text-muted-foreground">Conversational</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Nepali</p>
                  <p className="text-sm text-muted-foreground">Native</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Hindi</p>
                  <p className="text-sm text-muted-foreground">Fluent</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;