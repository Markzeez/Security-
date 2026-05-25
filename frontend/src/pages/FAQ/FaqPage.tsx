import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Faqs = [
  {
    question: "What is SecureCommunity?",
    answer:
      "SecureCommunity is a modern security management platform designed to help organizations monitor incidents, manage guards, track visitor activity, handle emergency alerts, and maintain complete security oversight from a single dashboard.",
    isOpenByDefault: true,
  },
  {
    question: "Can SecureCommunity monitor security activities in real time?",
    answer:
      "Yes. SecureCommunity provides real-time monitoring for guard patrols, incident reports, access logs, and emergency notifications. Administrators receive instant updates across all connected devices.",
  },
  {
    question: "Does SecureCommunity support visitor and access management?",
    answer:
      "Absolutely. The platform allows organizations to register visitors, generate digital passes, monitor entry and exit records, and manage access permissions securely and efficiently.",
  },
  {
    question: "Can security personnel use mobile devices on patrol?",
    answer:
      "Yes. Security officers can use mobile phones or tablets to log patrol updates, submit incident reports, scan checkpoints, and communicate directly with the control center in real time.",
  },
  {
    question: "Is SecureCommunity suitable for different industries?",
    answer:
      "Yes. SecureCommunity is designed for offices, residential estates, schools, hospitals, warehouses, hotels, and corporate facilities. The platform adapts to different security workflows and operational needs.",
  },
  {
    question: "How secure is the data stored on SecureCommunity?",
    answer:
      "SecureCommunity uses encrypted communication, role-based access control, and secure cloud infrastructure to ensure that sensitive security data remains protected at all times.",
  },
  {
    question: "How do I contact customer support?",
    answer:
      "Our support team is available through email, live chat, and phone support. Clients also gain access to onboarding resources, training materials, and a dedicated knowledge base.",
  },
];

interface FAQItemProps {
  question: string;
  answer: string;
  isOpenByDefault?: boolean;
}

const FAQItem: React.FC<FAQItemProps> = ({
  question,
  answer,
  isOpenByDefault = false,
}) => {
  const [isOpen, setIsOpen] = useState(isOpenByDefault);

  const IconComponent = isOpen ? Minus : Plus;

  return (
    <motion.div
      className="mb-4 rounded-lg overflow-hidden border border-transparent"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <button
        className={`flex justify-between items-start w-full text-left py-4 px-6 focus:outline-none transition-colors duration-300 rounded-lg ${
          isOpen
            ? "bg-[#030304] text-white"
            : "bg-[#030304] hover:bg-[#07070a] text-white"
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-start">
          <div
            className={`mr-4 p-1.5 rounded-full border-2 ${
              isOpen
                ? "border-blue-500 bg-transparent"
                : "border-blue-500 bg-transparent"
            }`}
          >
            <IconComponent className="h-4 w-4 text-blue-500 stroke-2" />
          </div>

          <span className="text-lg font-normal text-white">{question}</span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="text-white pt-2 pb-4 px-6 text-sm bg-[#030304] rounded-b-lg"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <p className="pl-[38px] leading-relaxed text-gray-300">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQSection: React.FC = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black p-4 font-sans">
      <motion.div
        className="max-w-3xl w-full p-8 md:p-12 relative z-10"
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Your Top Questions,
            <span className="block text-blue-500">Answered</span>
          </h2>
        </div>

        <div className="space-y-2">
          {Faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpenByDefault={faq.isOpenByDefault}
            />
          ))}
        </div>
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-gray-900/50 via-transparent to-transparent opacity-50"></div>
        <div className="absolute top-1/4 right-0 transform translate-x-1/2 w-[600px] h-[600px] bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <div className="App">
      <FAQSection />
    </div>
  );
};

export default App;
