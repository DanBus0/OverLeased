import React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileText, HelpCircle, DollarSign, Clock, ChevronDown, Check, ShieldCheck, ArrowRight, CheckCircle2, Shield, Star } from "lucide-react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function HeroSection() {
  const trackGetStartedClick = (location: string) => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "get_started_click", {
        location: location
      });
      console.log(`[GA4] get_started_click fired with location: ${location}`);
    }
  };

  const faqItems = [
    {
      icon: FileText,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      question: "What's in the Guide?",
      answer: "Your personalized guide includes all available lease exit strategies with clear cost breakdowns and a final recommendation that fits your specific situation."
    },
    {
      icon: Shield,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
      question: "Why Do I Need This?",
      answer: "Know exactly where you stand before making decisions to exit your lease. Avoid costly mistakes and identify opportunities to save money. We lay out every option you have and the benefits of each option when it comes to ending your lease early."
    },
    {
      icon: Clock,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
      question: "How Long Does It Take?",
      answer: "You'll receive your detailed PDF guide within 24-48 hours via email."
    },
    {
      icon: DollarSign,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
      question: "How Much Does It Cost?",
      answer: "Just $39 for your complete personalized lease-exit analysis."
    }
  ];

  return (
    <section className="relative bg-sky-50 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-sky-300/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-300/60 to-transparent"
        aria-hidden="true"
      />

      <div className="w-full relative">
        <div className="text-center pt-20 md:pt-24">
          {/* UNIFIED BOX - Desktop & Tablet */}
          <div className="hidden md:block">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-6">
              <div className="space-y-8">
                <div className="flex justify-center">
                  <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-blue-600">
                    <span className="h-px w-8 bg-blue-400/70" />
                    Lease Exit Guide
                    <span className="h-px w-8 bg-blue-400/70" />
                  </span>
                </div>

                {/* Tablet title */}
                <h1 className="text-[2.75rem] lg:text-6xl font-bold mb-0 leading-tight block lg:hidden text-slate-900">
                  <span className="block">End Your Car Lease Early</span>
                </h1>

                {/* Desktop title */}
                <h1 className="text-[4rem] font-bold leading-tight hidden lg:block text-slate-900 mb-0">
                  <span className="block">End Your Car Lease Early</span>
                </h1>

                {/* Subhead + CTA Section */}
                <div className="mt-6 flex flex-col items-center">
                  <h2 className="text-center text-[24px] md:text-[26px] font-bold leading-snug tracking-tight mb-7">
                    <span className="block text-slate-600 text-balance">Your car may be worth more than you owe.</span>
                    <span className="block text-blue-600 mt-1 text-balance">Find out how to get out early.</span>
                  </h2>
                  <Link
                    href="/get-started"
                    prefetch={true}
                    scroll
                    onClick={() => {
                      trackGetStartedClick("hero");
                      try { sessionStorage.setItem("forceScrollTopOnGetStarted", "1"); } catch {}
                    }}
                    className="group inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white text-base md:text-lg px-8 md:px-10 py-3.5 md:py-3 shadow-lg hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 font-bold rounded-2xl border-0"
                  >
                    Check My Lease Options
                    <ArrowRight className="ml-2.5 h-4 w-4 md:h-5 md:w-5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <span className="mt-3 inline-flex items-center rounded-full px-4 py-1 text-xs md:text-sm text-slate-500 italic">
                    Personalized Guide, $39
                  </span>
                </div>

                {/* FAQ Section - Now inside the same box */}
                <div className="!mt-16">
                  {/* FAQ Heading */}
                  <div className="text-center mb-6">
                    <div className="inline-block relative">
                      <h2 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-2">
                        Most Common Questions
                      </h2>
                      <div className="h-0.5 w-28 md:w-32 bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400 rounded-full mx-auto"></div>
                    </div>
                  </div>
                  
                  <div className="max-w-7xl mx-auto">
                    <Accordion type="single" collapsible className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
                      {faqItems.map((item, index) => {
                        const IconComponent = item.icon;
                        
                        return (
                          <AccordionItem 
                            key={index}
                            value={`faq-${index}`}
                            className="bg-white border-2 border-slate-200 text-slate-900 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-xl overflow-hidden"
                          >
                            <AccordionTrigger className="hover:no-underline px-7 pt-7 pb-3 md:px-7 md:pt-7 md:pb-3.5 [&>svg]:hidden">
                              <div className="flex flex-col items-center text-center w-full gap-2.5 md:gap-3">
                                <div className={`${item.iconBg} rounded-lg w-12 h-12 md:w-14 md:h-14 flex items-center justify-center flex-shrink-0 shadow-sm`}>
                                  <IconComponent className={`h-6 w-6 md:h-7 md:w-7 ${item.iconColor}`} />
                                </div>
                                
                                <h3 className="text-sm md:text-base font-bold text-slate-900 leading-tight">
                                  {item.question}
                                </h3>
                                
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs md:text-sm text-blue-600 font-semibold">Learn More</span>
                                  <ChevronDown className="h-3.5 w-3.5 text-blue-600" />
                                </div>
                              </div>
                            </AccordionTrigger>
                            
                            <AccordionContent className="px-7 pb-7 pt-4 md:px-7 md:pb-7 md:pt-4">
                              <p className="text-xs md:text-sm text-slate-700 leading-[1.6] text-center font-medium">
                                {item.answer}
                              </p>
                            </AccordionContent>
                          </AccordionItem>
                        );
                      })}
                    </Accordion>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* UNIFIED BOX - Mobile Only */}
          <div className="md:hidden">
            <div className="mx-auto max-w-lg px-4 pb-6 pt-4">
              <div className="space-y-6">
                <div className="flex justify-center">
                  <span className="inline-flex items-center gap-2 text-[0.6875rem] font-bold tracking-[0.2em] uppercase text-blue-600">
                    <span className="h-px w-6 bg-blue-400/70" />
                    Lease Exit Guide
                    <span className="h-px w-6 bg-blue-400/70" />
                  </span>
                </div>

                {/* Hero Title - Mobile */}
                <h1 className="text-[2.5rem] sm:text-[3rem] font-bold leading-[1.1] sm:leading-tight text-slate-900">
                  <span className="block">End Your Car</span>
                  <span className="block">Lease Early</span>
                </h1>

                {/* Subhead + CTA Section - Mobile */}
                <div className="mt-2 flex flex-col items-center">
                  <h2 className="text-center text-[19px] font-bold leading-snug tracking-tight mb-6">
                    <span className="block text-slate-600 text-balance">
                      Your car may be worth
                      <br />
                      more than you owe.
                    </span>
                    <span className="block text-blue-600 mt-1 text-balance">Find out how to get out early.</span>
                  </h2>
                  <Link
                    href="/get-started"
                    prefetch={true}
                    scroll
                    onClick={() => {
                      trackGetStartedClick("hero");
                      try { sessionStorage.setItem("forceScrollTopOnGetStarted", "1"); } catch {}
                    }}
                    className="group inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white text-[0.875rem] px-5 py-2.5 shadow-lg hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.98] transition-all duration-200 font-bold rounded-xl border-0 w-full max-w-[280px] whitespace-nowrap"
                  >
                    Check My Lease Options
                    <ArrowRight className="ml-2 h-4 w-4 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <span className="mt-3 inline-flex items-center rounded-full px-4 py-1 text-xs text-slate-500 italic">
                    Personalized Guide, $39
                  </span>
                </div>

                {/* FAQ Section - Now inside the same box */}
                <div className="!mt-10">
                  {/* FAQ Heading */}
                  <div className="text-center mb-5">
                    <div className="inline-block relative">
                      <h2 className="text-lg font-bold text-gray-900 mb-2">
                        Most Common Questions
                      </h2>
                      <div className="h-0.5 w-28 bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400 rounded-full mx-auto"></div>
                    </div>
                  </div>
                  
                  <Accordion type="single" collapsible className="grid grid-cols-2 gap-2.5 mb-0">
                    {faqItems.map((item, index) => {
                      const IconComponent = item.icon;
                      
                      return (
                        <AccordionItem 
                          key={index}
                          value={`faq-${index}`}
                          className="bg-white border-2 border-slate-200 text-slate-900 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-xl overflow-hidden"
                        >
                          <AccordionTrigger className="hover:no-underline px-3 pt-3 pb-2 [&>svg]:hidden">
                            <div className="flex flex-col items-center text-center w-full gap-1.5">
                              <div className={`${item.iconBg} rounded-lg w-10 h-10 flex items-center justify-center flex-shrink-0 shadow-sm`}>
                                <IconComponent className={`h-5 w-5 ${item.iconColor}`} />
                              </div>
                              
                              <h3 className="text-[0.8125rem] font-bold text-slate-900 leading-tight">
                                {item.question}
                              </h3>
                              
                              <div className="flex items-center gap-1">
                                <span className="text-[0.6875rem] text-blue-600 font-semibold">Learn More</span>
                                <ChevronDown className="h-3 w-3 text-blue-600" />
                              </div>
                            </div>
                          </AccordionTrigger>
                          
                          <AccordionContent className="px-3 pb-3 pt-2">
                            <p className="text-[0.75rem] text-slate-700 leading-[1.5] text-center font-medium">
                              {item.question === "How Much Does It Cost?" ? (
                                <>Just $39 for your complete personalized <span className="whitespace-nowrap">lease-exit analysis.</span></>
                              ) : (
                                item.answer
                              )}
                            </p>
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}