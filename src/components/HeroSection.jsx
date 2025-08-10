import { ArrowDown01Icon, ArrowDownIcon } from "lucide-react";

export const HeroSection = () => {
    return (
        <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-4"
        > 
        <div className="container max-w-4xl mx-auto text-left z-10">
            <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                    <span className="animate-fade-in-delay-1"> Hi, I'm </span>
                    <span> Lily </span>
                    <span className="animate-fade-in-delay-2" > Mosisa </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-4">
                    I am a full time student and I create websites and mobile apps.
                </p>
                <div className= "container" style={{ position: "relative"}}>
                    <img src="/projects/background.png" alt="Img"  style={{ width: '300px', height: 'auto',  position: 'absolute', top: -100, right: -100 }} /> 
                    </div>
                <div className="pt-4 opacity-0 animate-fade-in-delay-4">
                    <a href= "#projects" className="cosmic-button">
                        View My Work
                    </a>
                </div>
            </div>
        </div>

        <div className="absolute bottom-8 let-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span> 
            <ArrowDownIcon/>
        </span>

        </div>

        </section>
    );
};