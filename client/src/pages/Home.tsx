import { LeadForm } from "@/components/LeadForm";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Palette, PhoneCall, ShieldCheck, Sparkles, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const scrollToForm = () => {
    document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Header / Nav */}
      <header className="absolute top-0 left-0 right-0 z-50 py-4 md:py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-white p-2 rounded-lg">
            <Palette className="h-6 w-6" />
          </div>
          <span className="text-white font-display font-bold text-2xl tracking-tight">
            WrapMyKitchen<span className="text-primary">.</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 text-white font-semibold">
            <PhoneCall className="h-5 w-5 text-primary" />
            <span>(800) 123-4567</span>
          </div>
          <Button 
            onClick={scrollToForm}
            className="font-bold bg-white text-secondary hover:bg-gray-100 hover-elevate active-elevate-2 shadow-lg"
          >
            Get a Quote
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-16">
        {/* Background Image requested in prompt */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('https://wrapmykitchen.com/wp-content/uploads/2023/03/Depositphotos_378235384_XL-scaled.jpg')"
          }}
        />
        <div className="absolute inset-0 z-0 hero-overlay" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Hero Text */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-white space-y-6 max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold tracking-wide">The Premier Kitchen Wrapping Service</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-tight">
                Transform Your Kitchen in <span className="text-gradient">Days, Not Weeks.</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-gray-200 leading-relaxed max-w-xl">
                Get the look of a brand new kitchen without the cost, mess, or hassle of a full renovation. Premium architectural finishes built to last.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary h-6 w-6 shrink-0" />
                  <span className="font-medium text-gray-200">Save up to 70% vs Replacing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary h-6 w-6 shrink-0" />
                  <span className="font-medium text-gray-200">5-Year Warranty</span>
                </div>
              </div>
            </motion.div>

            {/* Lead Form Component */}
            <motion.div 
              id="quote-form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="lg:ml-auto w-full max-w-md"
            >
              <LeadForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust / Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Why Choose Wrap My Kitchen?
            </h2>
            <p className="text-lg text-muted-foreground">
              We use premium architectural vinyl that perfectly mimics wood, marble, stone, and solid colors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Extremely Durable</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our architectural films are heat, water, and scratch resistant. Designed to withstand the rigors of a busy kitchen environment.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:shadow-lg transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-0" />
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary relative z-10">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3 relative z-10">Quick Installation</h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                Most standard kitchens are completely transformed in just 1-2 days. No demolition, no dust, and minimal disruption to your home.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <Hammer className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Cost-Effective</h3>
              <p className="text-muted-foreground leading-relaxed">
                Achieve a high-end luxury look for a fraction of the cost of replacing your cabinets and countertops. Keep your sturdy existing boxes.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-6">
                A Simple 3-Step Process to Your Dream Kitchen
              </h2>
              <p className="text-lg text-muted-foreground mb-10">
                We've streamlined our remodeling process to make getting a new kitchen as stress-free as possible.
              </p>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center font-display font-bold text-xl">
                    1
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-secondary mb-2">Request a Quote</h4>
                    <p className="text-muted-foreground">Fill out our simple form. We'll review your kitchen details and provide a transparent, competitive estimate.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center font-display font-bold text-xl">
                    2
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-secondary mb-2">Choose Your Design</h4>
                    <p className="text-muted-foreground">Select from hundreds of premium architectural finishes including authentic wood grains, modern mattes, and stunning stone.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-primary text-white shadow-lg shadow-primary/30 flex items-center justify-center font-display font-bold text-xl">
                    3
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-secondary mb-2">Expert Installation</h4>
                    <p className="text-muted-foreground">Our certified installers carefully prep and wrap every surface, leaving you with a flawless factory-grade finish in days.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* Unsplash kitchen interior modern */}
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop" 
                alt="Modern Kitchen" 
                className="rounded-2xl shadow-2xl object-cover w-full h-[500px]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-secondary text-lg">500+ Kitchens</p>
                    <p className="text-sm text-muted-foreground">Successfully wrapped</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery / Services Preview */}
      <section className="py-20 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Limitless Possibilities.
              </h2>
              <p className="text-gray-400 text-lg">
                See the incredible transformations. From outdated oak to modern matte black, or laminate to luxurious marble.
              </p>
            </div>
            <Button 
              variant="outline" 
              onClick={scrollToForm}
              className="bg-transparent border-white/20 text-white hover:bg-white hover:text-secondary shrink-0"
            >
              Start Your Project
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Unsplash beautiful kitchen cabinets */}
            <div className="group overflow-hidden rounded-xl bg-white/5 border border-white/10 aspect-square relative cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop" 
                alt="White modern cabinets" 
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-xl">Modern Matte White</span>
              </div>
            </div>

            {/* Unsplash dark kitchen */}
            <div className="group overflow-hidden rounded-xl bg-white/5 border border-white/10 aspect-square relative cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
                alt="Dark modern cabinets" 
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-xl">Charcoal & Wood Grain</span>
              </div>
            </div>

            {/* Unsplash kitchen island marble */}
            <div className="group overflow-hidden rounded-xl bg-white/5 border border-white/10 aspect-square relative cursor-pointer sm:col-span-2 lg:col-span-1">
              <img 
                src="https://images.unsplash.com/photo-1556909212-d5b604d0c90d?q=80&w=2070&auto=format&fit=crop" 
                alt="Countertop wrap" 
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-xl">Carrara Marble Countertops</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA & Footer */}
      <footer className="bg-background border-t border-border pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-3xl p-8 md:p-12 text-center text-white mb-16 shadow-2xl shadow-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl" />
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 relative z-10">
              Ready for a Kitchen Makeover?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto relative z-10">
              Stop living with a kitchen you don't love. Get the premium look you deserve at a fraction of the cost. Contact us today for a free estimate.
            </p>
            <Button 
              size="lg" 
              onClick={scrollToForm}
              className="bg-white text-primary hover:bg-gray-100 font-bold h-14 px-8 text-lg hover-elevate active-elevate-2 shadow-lg relative z-10"
            >
              Get Your Free Quote Now
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-border/60">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-primary text-white p-2 rounded-lg">
                  <Palette className="h-5 w-5" />
                </div>
                <span className="text-secondary font-display font-bold text-xl tracking-tight">
                  WrapMyKitchen<span className="text-primary">.</span>
                </span>
              </div>
              <p className="text-muted-foreground max-w-sm">
                The smart, sustainable, and stunning alternative to kitchen replacement. Premium architectural wrapping services for modern homes.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-secondary mb-4">Services</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Cabinet Wrapping</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Countertop Overlays</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Appliance Wrapping</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Commercial Projects</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-secondary mb-4">Contact</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-primary" />
                  (800) 123-4567
                </li>
                <li>info@wrapmykitchen.com</li>
                <li>Available Mon-Sat, 8am - 6pm</li>
              </ul>
            </div>
          </div>

          <div className="py-6 text-center text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} Wrap My Kitchen. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-secondary">Privacy Policy</a>
              <a href="#" className="hover:text-secondary">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
