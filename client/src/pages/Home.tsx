import { LeadForm } from "@/components/LeadForm";
import { motion } from "framer-motion";
import { CheckCircle2, PhoneCall, ChevronRight, PlayCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import headerImg from "@assets/image_1772814508475.png";
import beforeAfterImg from "@assets/image_1772814518683.png";
import solutionImg from "@assets/image_1772814526617.png";
import comparisonImg from "@assets/image_1772814541449.png";
import techImg from "@assets/image_1772814549232.png";
import videoPlaceholder from "@assets/image_1772814561507.png";
import gallery1 from "@assets/image_1772814570649.png";
import gallery2 from "@assets/image_1772814579978.png";
import colorsImg from "@assets/image_1772814588320.png";
import processImg from "@assets/image_1772814599643.png";
import reviewsImg from "@assets/image_1772814608052.png";
import pricingImg from "@assets/image_1772814616782.png";
import faqImg from "@assets/image_1772814624529.png";
import footerLogo from "@assets/image_1772814632080.png";

import headerNewImg from "@assets/image_1772814941997.png";

export default function Home() {
  const scrollToForm = () => {
    document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Top Banner / Navigation */}
      <header className="bg-black text-white py-4 px-6 flex justify-between items-center z-50 sticky top-0 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center p-1 border-2 border-[#009933]">
            <span className="text-white font-black text-[10px] leading-none text-center italic">wrap<br/><span className="text-[#009933] text-[8px]">kitchen</span></span>
          </div>
        </div>
        
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium opacity-90">
          <a href="#" className="hover:text-[#009933] transition-colors">Commercial projects</a>
          <div className="flex items-center gap-1 cursor-pointer hover:text-[#009933] transition-colors">
            About us <ChevronRight className="w-3 h-3 rotate-90" />
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-[#009933] transition-colors">
            Products <ChevronRight className="w-3 h-3 rotate-90" />
          </div>
          <a href="#" className="hover:text-[#009933] transition-colors">How to</a>
          <a href="#" className="hover:text-[#009933] transition-colors">Inspiration</a>
          <a href="#" className="hover:text-[#009933] transition-colors">Photo gallery</a>
        </nav>

        <div className="flex items-center gap-4">
          <Button 
            onClick={scrollToForm} 
            className="bg-[#009933] text-white rounded-md px-6 font-bold hover:bg-[#007a28] h-10"
          >
            Get a quote
          </Button>
          <div className="hidden sm:flex items-center gap-4 opacity-80">
            <div className="w-5 h-5 border border-white rounded-sm" />
            <div className="w-5 h-5 border border-white rounded-sm" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center justify-center text-center">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${headerNewImg}')` }}
        />
        <div className="absolute inset-0 bg-black/30 z-0" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-7xl font-black text-white mb-6 leading-tight drop-shadow-lg">
            A new look for your kitchen
          </h1>
          <p className="text-white text-xl md:text-2xl font-bold mb-2 drop-shadow-md">
            Get your quote in 15 minutes.
          </p>
          <p className="text-white text-xl md:text-2xl font-bold mb-10 drop-shadow-md">
            Text pictures of your kitchen at <a href="tel:954-799-6844" className="underline">954-799-6844</a>
          </p>
          <Button 
            size="lg" 
            onClick={scrollToForm}
            className="bg-[#009933] text-white rounded-md px-12 py-8 text-xl font-bold hover:bg-[#007a28] shadow-2xl"
          >
            Get a quote
          </Button>
        </div>

        {/* Floating Circle Images */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 flex gap-4 z-20">
          <div className="w-64 h-64 rounded-full border-8 border-white overflow-hidden shadow-xl relative group">
            <img src={beforeAfterImg} alt="Before" className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 px-4 py-1 rounded-full text-black font-bold">Before</div>
          </div>
          <div className="w-64 h-64 rounded-full border-8 border-white overflow-hidden shadow-xl relative">
             <div className="absolute inset-0 bg-[#009933]/90 flex flex-col items-center justify-center p-6 text-center text-white z-10">
               <p className="font-bold text-lg leading-tight">Why choose between painting or replacing your cabinets when you can wrap for less and with less effort?</p>
             </div>
          </div>
          <div className="w-64 h-64 rounded-full border-8 border-white overflow-hidden shadow-xl relative group">
            <img src={beforeAfterImg} alt="After" className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 px-4 py-1 rounded-full text-black font-bold">After</div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="benefits" className="pt-40 pb-20 bg-[#f6fcf5]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-[40px] overflow-hidden shadow-lg border border-gray-100">
               <div className="h-64 overflow-hidden">
                 <img src={solutionImg} alt="Old Method" className="w-full h-full object-cover grayscale" />
               </div>
               <div className="p-10 bg-[#009933] text-white min-h-[400px]">
                 <div className="flex items-center gap-4 mb-6">
                    <XCircle className="w-10 h-10 text-red-500 fill-white" />
                    <h3 className="text-2xl font-bold">Painting or replacing your cabinets</h3>
                 </div>
                 <ul className="space-y-4 text-lg opacity-90">
                   <li>High cost of renovations</li>
                   <li>Lots of time and hassle</li>
                   <li>Disorder and discomfort</li>
                   <li>Disruption of everyday life</li>
                 </ul>
               </div>
            </div>

            <div className="bg-white rounded-[40px] overflow-hidden shadow-lg border border-gray-100">
               <div className="h-64 overflow-hidden">
                 <img src={solutionImg} alt="The ideal solution" className="w-full h-full object-cover" />
               </div>
               <div className="p-10 bg-[#333333] text-white min-h-[400px]">
                 <div className="flex items-center gap-4 mb-6">
                    <CheckCircle2 className="w-10 h-10 text-[#009933]" />
                    <h3 className="text-2xl font-bold">The ideal solution (wrap)</h3>
                 </div>
                 <ul className="space-y-4 text-lg opacity-90">
                   <li>Reduced cost</li>
                   <li>Quick and clean installation</li>
                   <li>Ease of application</li>
                   <li>Aesthetics and durability</li>
                 </ul>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is Section */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-[#009933] text-4xl font-bold mb-4">What is Wrap My Kitchen?</h2>
          <p className="text-xl text-gray-600 mb-12">In a nutshell, this game-changing solution upgrades ( A to B ) your kitchen cabinets in one day, offering unbeatable value.</p>
          <img src={comparisonImg} alt="Comparison A to B" className="w-full rounded-2xl shadow-xl" />
        </div>
      </section>

      {/* Tech Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              When it comes time to renovate your kitchen, you may be wondering: paint or change the cabinets? What if we told you that there is a much cheaper alternative? With Wrap My Kitchen, forget about the overspending and hassle of traditional renovations. Less expensive than replacing and infinitely simpler than painting, our wrap transforms your kitchen in a day.
            </p>
          </div>
          <div className="md:w-1/2 space-y-4">
            <h3 className="text-xl font-bold mb-6">Our wrap is easy to install using our SmartWrap technology</h3>
            <ul className="space-y-4 text-lg font-bold">
              <li>No sanding required</li>
              <li>No primer required</li>
              <li>No dirt, no dust</li>
              <li>Adhesive</li>
              <li>The project can be carried out in stages</li>
            </ul>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 mt-12 text-center">
           <div className="relative rounded-2xl overflow-hidden shadow-2xl">
             <img src={videoPlaceholder} alt="Video" className="w-full" />
             <div className="absolute inset-0 flex items-center justify-center bg-black/20 group cursor-pointer">
                <PlayCircle className="w-20 h-20 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
             </div>
           </div>
           <p className="mt-8 text-gray-600 text-lg">Unlike paint, Wrap My Kitchen offers a durable, easy-care and scratch-resistant finish. Your kitchen will look like a new kitchen made by a professional.</p>
        </div>
      </section>

      {/* Examples Section */}
      <section className="py-20 bg-[#f6fcf5]">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-[#009933] text-3xl font-bold mb-12">Examples of projects that can be carried out with Wrap My Kitchen</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <img src={gallery1} alt="Example 1" className="w-full rounded-xl shadow-md" />
            <img src={gallery2} alt="Example 2" className="w-full rounded-xl shadow-md" />
          </div>
        </div>
      </section>

      {/* Colors Section */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-[#009933] text-3xl font-bold mb-12">More than 35 colors available</h2>
          <img src={colorsImg} alt="Colors" className="w-full max-w-4xl mx-auto" />
        </div>
      </section>

      {/* Installation Process */}
      <section className="py-20 bg-[#f6fcf5] text-center">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-[#009933] text-3xl font-bold mb-2">Installation Process</h2>
          <p className="text-gray-600 mb-12 font-medium">Professional Installer or DIY</p>
          <img src={processImg} alt="Installation Process" className="w-full" />
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-[#009933] text-3xl font-bold mb-12">What our customers are saying</h2>
          <img src={reviewsImg} alt="Reviews" className="w-full max-w-5xl mx-auto" />
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white text-center border-t">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-[#009933] text-3xl font-bold mb-2">Approximate price of a project</h2>
          <p className="text-gray-600 mb-12">Contact us to get a free quote.</p>
          <img src={pricingImg} alt="Pricing" className="w-full max-w-5xl mx-auto" />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#f6fcf5]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-[#009933] text-4xl font-bold mb-12 text-center">Have questions?</h2>
          <img src={faqImg} alt="FAQ" className="w-full" />
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="quote-form" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <h4 className="text-[#009933] font-bold text-xl">Contact us</h4>
            <p className="text-lg">954.799.6844</p>
            <p className="text-lg">infoflorida@wrapmykitchen.com</p>
          </div>
          <div className="space-y-6">
            <h4 className="text-[#009933] font-bold text-xl">Links</h4>
            <ul className="space-y-3 opacity-80 text-lg">
              <li>About us</li>
              <li>Warranty</li>
              <li>Painting vs Wrapping</li>
              <li>Products</li>
              <li>Inspiration</li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-[#009933] font-bold text-xl">Follow us</h4>
            <div className="flex gap-4">
               {/* Social Icons would go here */}
               <div className="w-10 h-10 rounded-full bg-[#009933] flex items-center justify-center">f</div>
               <div className="w-10 h-10 rounded-full bg-[#009933] flex items-center justify-center">i</div>
               <div className="w-10 h-10 rounded-full bg-[#009933] flex items-center justify-center">y</div>
               <div className="w-10 h-10 rounded-full bg-[#009933] flex items-center justify-center">t</div>
            </div>
          </div>
        </div>
        <div className="text-center mt-20 pt-8 border-t border-white/10 opacity-60">
           © 2025 Wrap My Kitchen. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
