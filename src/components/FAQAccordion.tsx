import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQItem[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div id="faq-accordion-container" className="space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = activeIndex === index;
        return (
          <div 
            key={index} 
            id={`faq-item-${index}`}
            className="border border-slate-200 bg-white rounded-xl overflow-hidden transition-all duration-200 hover:shadow-md"
          >
            <button
              onClick={() => toggleIndex(index)}
              className="w-full flex items-center justify-between p-5 text-left text-slate-900 font-semibold text-sm sm:text-base cursor-pointer focus:outline-none focus:bg-slate-50 hover:bg-slate-50 transition-colors"
              aria-expanded={isOpen}
            >
              <div className="flex items-start space-x-3 pr-4">
                <HelpCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <span>{faq.question}</span>
              </div>
              <div>
                {isOpen ? (
                  <ChevronUp className="h-5 w-5 text-slate-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-slate-400 flex-shrink-0" />
                )}
              </div>
            </button>
            
            {isOpen && (
              <div 
                id={`faq-answer-${index}`}
                className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-100 bg-slate-50 leading-relaxed"
              >
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
