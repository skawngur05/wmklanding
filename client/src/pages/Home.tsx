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

export default function Home() {
  const scrollToForm = () => {
    document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Top Banner */}
      <div className="bg-[#009933] text-white py-2 px-4 flex justify-between items-center text-sm md:text-base font-bold">
        <div className="flex items-center gap-2">
          <PhoneCall className="h-4 w-4" />
          <span>954.799.6844</span>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
           <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center p-2 z-50 border-4 border-[#009933]">
              <span className="text-white font-black text-xl leading-none text-center">wrap<br/><span className="text-[#009933] text-sm">kitchen</span></span>
           </div>
        </div>
        <Button size="sm" variant="outline" onClick={scrollToForm} className="bg-black text-white border-none rounded-full px-6 hover:bg-gray-900">
          Get a quote
        </Button>
      </div>

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-center">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://wrapmykitchen.com/wp-content/uploads/2023/03/Depositphotos_378235384_XL-scaled.jpg')` }}
        />
        <div className="absolute inset-0 bg-black/40 z-0" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
            The Renovation Revolution is Here – Wrap Your Kitchen in Style
          </h1>
          <Button 
            size="lg" 
            onClick={() => document.getElementById('benefits')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#009933] text-white rounded-full px-10 py-7 text-xl font-bold hover:bg-[#007a28]"
          >
            Discover the benefits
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
