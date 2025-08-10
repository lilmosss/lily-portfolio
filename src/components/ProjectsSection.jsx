import { ArrowRightIcon, ExternalLinkIcon, GithubIcon } from "lucide-react";


const projects = [
    { id: 1,
      title: "LabQuest",
      descriptions: "The website provides interactive lab simulations for science students, covering topics in physics, chemistry, and astronomy. Students can select from subjects and specific labs, and then engage in step-by-step animated simulations that allow them to experiment with scientific principles.",
      image: "/projects/img1.jpg",
      tags: ["JavaScript", "HTML", "CSS"],
      demoUrl: "https://youtu.be/JsnuTdWn5jM",

     },
     { id: 2,
        title: "Soteria",
        image: "/projects/img2.jpg",
        descriptions: "Soteria is a metro safety app which provides resources for women to be aware of the dangers around them. Discover the innovative mobile app interface with emergency call features and the Soteria app providing safety resources for women.",
        tags: ["Swift", "Figma"],
        demoUrl: "https://youtu.be/PP2lR3yyL2k",
       },
       { id: 3,
        title: "GOaling Down the Rabbit Hole",
        image: "/projects/img3.jpg",
        descriptions: "GOaling Down the Rabbit Hole is an Alice in Wonderland themed goal tracker that blends childlike wonder with adult reality. As you work towards your goal, the white rabbit falls further down the rabbit hole, towards the tea party--but, if you don't finish your goal on time, you are met with the wrath of the queen of hearts, and a text message is sent to a number of your choosing. Whether you set it to text your friends, or yourself, we hope it's enough motivation to get things done.",
        tags: ["JavaScript", "HTML", "CSS"],
        demoUrl: "https://vimeo.com/1059527247?fl=pl&fe=sh",
  
       },
    
];

export const ProjectsSection = () => {

    return (
        <section  id="projects" className= "py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    {" "}
                    Featured <span className="text-primary"> Projects </span>
                </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Here are some of my recent projects.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects?.map((project,key) => (
                        <div 
                            key={key} 
                            className="group-bg-card rounded--lg overflow-hidden shadows-xs card-hover"
                            >
                            <div className="h-48 overflow-hidden"> 
                                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                /> 
                            </div> 
                            <div className="p-6">
                                <div className="flex-wrap gap-2 mb-4"> 
                                    {project.tags?.map((tag) => (
                                        <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"> 
                                        {tag}
                                        </span>
                                    ))}
                            </div> 
                            </div> 
                            <h3 className="text-xl font-semibold mb-1"> {project.title} </h3>
                            <p className="text-muted-foreground text-sm mb-4"> 
                                 {project.descriptions}
                            </p>
                            <div className="flex justify-between items-center">
                                <div className="flex space-x-3">
                                    <a href={project.demoUrl}
                                        target="_blank"
                                        className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                        >
                                            <ExternalLinkIcon size={20} /> 
                                            <span> Watch Demo </span>
                                    </a>
                            </div> 
                            </div> 
                        </div> 
                    ))}
                </div>
                <div className="text-center mt-12"> 
                </div>

            </div>
        </section> 

    );
};