import { NavBar } from "../components/NavBar";
import { ThemeToggle } from "../components/ThemeToggle";
import { HeroSection } from "../components/HeroSection";
import { SkillsSection } from "../components/SkillsSection";
import { ContactSection } from "../components/ContactSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { StarBackground } from "@/components/StarBackground";
import { Footer } from "../components/Footer";
export const Home = () => {
    return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        
        { /* Theme Toggle */ }
        <ThemeToggle/>

        { /* Background Effects */ }
        <StarBackground/> 
        { /* Navbar */ }
         <NavBar/>

        { /* Main Content */ }
        <main>
        <HeroSection /> 
        <SkillsSection/>
        <ProjectsSection/> 
        <ContactSection/> 
         </main>

        { /* Footer */ }
        <Footer/> 
         </div>
    );     
};