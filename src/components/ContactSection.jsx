import { Linkedin, LinkedinIcon, Mail, MailIcon, MapPinIcon, PhoneForwardedIcon, PhoneIcon } from "lucide-react"

export const ContactSection = () => 
    {
    return (

        <section id="contact" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl ">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Get In <span className="text-primary"> Touch </span>
                </h2>

                <p className="tetx-center text-muted-foreground mb-12 max-w-2xl mx auto">

                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 bg-card p-20 rounded-lg shadow-md] card-hover" >
                    <h3 className="text-2xl font-semibold mb-6"> Contact Information </h3>
                    <div className="space-y-6 jusitfy-center">
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <MailIcon className="h-6 w-6 text-primary/10"/>{" "} 
                            </div>
                            <div> 
                                <h4 className="font-medium"> Email </h4>
                                <a
                                    href="mailto:hello@gmail.com"
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                    >  mosisalily@gmail.com
                                    </a>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <PhoneIcon className="h-6 w-6 text-primary/10"/>{" "} 
                            </div>
                            <div> 
                                <h4 className="font-medium"> Phone Number </h4>
                                <a
                                    href="tel:+13017877587"
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                    >  +1 (301)-787-7587
                                    </a>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <MapPinIcon className="h-6 w-6 text-primary/10"/>{" "} 
                            </div>
                            <div> 
                                <h4 className="font-medium"> Location </h4>
                                <a
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                    >  Wellesley, MA
                                    </a>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                            <LinkedinIcon className="h-6 w-6 text-primary/10"/>{" "} 
                            </div>
                            <div> 
                                <h4 className="font-medium"> Linkedin </h4>
                                <a
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                    >    <a href="https://www.linkedin.com/in/lily-mosisa-1b3a19245/" target="_blank">
                                        LilyMosisa/linkedin
                                        </a> 
                                    </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}