// import React, { useState } from "react";
// import { Minus, Plus } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// // --- Updated FAQ Data for School Management System ---
// const Faqs = [
//   {
//     question: "What is ClassPulse School Manager?",
//     answer:
//       "ClassPulse School Manager is a modern school management system designed to simplify academic, administrative, and communication tasks. It helps schools manage attendance, results, teacher activities, parent communication, student profiles, class schedules, and much more—all in one place.",
//     isOpenByDefault: true,
//   },
//   {
//     question: "Is ClassPulse free to use?",
//     answer:
//       "ClassPulse provides flexible pricing depending on the school's size and the features required. Many schools start with our basic plan and upgrade as their needs grow. Contact our support team for the latest pricing options.",
//   },
//   {
//     question: "Can parents access their children’s attendance and results?",
//     answer:
//       "Yes. Parents can use their mobile phones to instantly see daily attendance, term results, assignments, and teacher feedback. This ensures transparency and strengthens communication between home and school.",
//   },
//   {
//     question: "Does ClassPulse work for all levels of education?",
//     answer:
//       "Absolutely. ClassPulse supports nursery, primary, secondary, and tertiary institutions. Each level gets tools tailored to its structure, from early-childhood progress reports to advanced grading systems.",
//   },
//   {
//     question: "Can teachers take attendance from their devices?",
//     answer:
//       "Yes. Teachers can take attendance directly from their laptops or mobile phones in real time. The system updates parent dashboards and the admin portal automatically.",
//   },
//   {
//     question: "How do I contact customer support?",
//     answer:
//       "Support is available through email, phone, or in-app messaging. Schools can also browse our help center for tutorials, setup guides, and troubleshooting resources.",
//   },
// ];

// interface FAQItemProps {
//   question: string;
//   answer: string;
//   isOpenByDefault?: boolean;
// }

// const FAQItem: React.FC<FAQItemProps> = ({
//   question,
//   answer,
//   isOpenByDefault = false,
// }) => {
//   const [isOpen, setIsOpen] = useState(isOpenByDefault);

//   const IconComponent = isOpen ? Minus : Plus;

//   return (
//     <motion.div
//       className="mb-4 rounded-lg overflow-hidden border border-transparent"
//       initial={{ opacity: 0, y: 10 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.5, ease: "easeOut" }}
//     >
//       <button
//         className={`flex justify-between items-start w-full text-left py-4 px-6 focus:outline-none transition-colors duration-300 rounded-lg ${
//           isOpen
//             ? "bg-[#030304] text-white"
//             : "bg-[#030304] hover:bg-[#07070a] text-white"
//         }`}
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         <div className="flex items-start">
//           <div
//             className={`mr-4 p-1.5 rounded-full border-2 ${
//               isOpen
//                 ? "border-blue-500 bg-transparent"
//                 : "border-blue-500 bg-transparent"
//             }`}
//           >
//             <IconComponent className="h-4 w-4 text-blue-500 stroke-2" />
//           </div>

//           <span className="text-lg font-normal text-white">{question}</span>
//         </div>
//       </button>

//       <AnimatePresence initial={false}>
//         {isOpen && (
//           <motion.div
//             className="text-white pt-2 pb-4 px-6 text-sm bg-[#030304] rounded-b-lg"
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.4, ease: "easeInOut" }}
//           >
//             <p className="pl-[38px] leading-relaxed text-gray-300">
//               {answer}
//             </p>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.div>
//   );
// };

// const FAQSection: React.FC = () => {
//   return (
//     <div className="flex justify-center items-center min-h-screen bg-black p-4 font-sans">
//       <motion.div
//         className="max-w-3xl w-full p-8 md:p-12 relative z-10"
//         initial={{ opacity: 0, scale: 0.98 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//       >
//         <div className="text-center mb-10">
//           <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
//             Your Top Questions,
//             <span className="block text-blue-500">Answered</span>
//           </h2>
//         </div>

//         <div className="space-y-2">
//           {Faqs.map((faq, index) => (
//             <FAQItem
//               key={index}
//               question={faq.question}
//               answer={faq.answer}
//               isOpenByDefault={faq.isOpenByDefault}
//             />
//           ))}
//         </div>
//       </motion.div>

//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-gray-900/50 via-transparent to-transparent opacity-50"></div>
//         <div className="absolute top-1/4 right-0 transform translate-x-1/2 w-[600px] h-[600px] bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
//       </div>
//     </div>
//   );
// };

// const App: React.FC = () => {
//   return (
//     <div className="App">
//       <FAQSection />
//     </div>
//   );
// };

// export default App;

import React from 'react'

function FaqPage() {
  return (
    <div>FaqPage</div>
  )
}

export default FaqPage