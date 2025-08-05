import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, MapPin, Calendar } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "SOC Co. Ltd",
      location: "Osaka, Japan",
      position: "In-house Software Engineer",
      period: "February 2024 – 2025",
      responsibilities: [
        "Led the development and maintenance of web applications using Java Spring Boot, Thymeleaf, and PostgreSQL",
        "Implemented dynamic front-end features with JavaScript, jQuery, and ReactJS, improving user experience"
      ],
      current: true
    },
    {
      company: "PicoTech Private Limited",
      location: "Nepal",
      position: "Freelancer | Full Stack Developer | Project Manager (Part Time)",
      period: "August 2019 – December 2023",
      responsibilities: [
        "Led development of web applications for school management, college systems, accounting, microfinance, and hospital management",
        "Created and implemented APIs for microfinance and hospital systems to enhance functionality",
        "Developed dynamic, user-friendly interfaces using JavaScript, jQuery, Ajax, and ReactJS",
        "Partnered with clients to analyze requirements, plan schedules, and deliver solutions",
        "Optimized systems with Node.js and Python, improving performance and scalability",
        "Conducted user training sessions and provided ongoing support for deployed systems"
      ]
    },
    {
      company: "Himalayan Everest Insurance Company Ltd.",
      location: "Hattisar, Kathmandu, Nepal",
      position: "Sr. Information Technology Officer",
      period: "August 2016 – December 2023",
      responsibilities: [
        "Developed Insurance Management Systems using VB.Net, C#, VC++, ASP.Net, Bootstrap, Oracle, SQL Server",
        "Led in-house system development including requirement analysis and hardware resource evaluation",
        "Implemented automated messaging systems for policy notifications and business status reports",
        "Designed and maintained corporate website using PHP integrated with MySQL",
        "Delivered custom MIS reports for departmental heads and management",
        "Led migration from Visual Basic 6.0 to .Net Framework with Oracle 11g integration",
        "Designed and maintained secure IT infrastructure with disaster recovery plans"
      ]
    },
    {
      company: "NLG Insurance Company Ltd.",
      location: "Nepal",
      position: "IT Supervisor",
      period: "August 2009 – August 2016",
      responsibilities: [
        "Designed and maintained corporate website using PHP integrated with MySQL",
        "Development of Insurance Management Systems using VB.Net, C#, Oracle, SQL Server",
        "Implemented and maintained Insurance Management System for 38 branches",
        "Managed IT infrastructure including branch installations and network troubleshooting",
        "Developed disaster recovery and business continuity plans"
      ]
    },
    {
      company: "Arhant Solution Pvt. Ltd.",
      location: "Nepal",
      position: "Senior Software Programmer",
      period: "June 2007 – June 2009",
      responsibilities: [
        "Designed UI and code, testing, & deployment of Insurance Management System",
        "Collaborated with team as Leader to deliver solutions on time and within scope",
        "Technologies: Visual Basic 6.0, VB.Net, C# | Databases: Oracle, MS SQL Server, Access"
      ]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Professional Experience
          </h2>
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