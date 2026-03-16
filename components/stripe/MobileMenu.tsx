"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { useState } from "react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: {
    label: string;
    href: string;
    children?: {
      label: string;
      description: string;
      href: string;
      icon: React.ReactNode;
    }[];
  }[];
}

export default function MobileMenu({ isOpen, onClose, navItems }: MobileMenuProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white z-50 lg:hidden shadow-2xl"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="relative w-8 h-8">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] rounded-lg" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 text-white"
                        fill="currentColor"
                      >
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </div>
                  </div>
                  <span className="text-xl font-semibold tracking-tight text-[#0A2540]">
                    Nexus
                  </span>
                </div>
                <motion.button
                  onClick={onClose}
                  className="p-2 text-[#0A2540] hover:bg-gray-100 rounded-lg transition-colors duration-200"
                  whileTap={{ scale: 0.95 }}
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 overflow-y-auto py-4">
                <nav className="px-4">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 + 0.1 }}
                      className="border-b border-gray-100 last:border-0"
                    >
                      {item.children ? (
                        <div>
                          <button
                            onClick={() => toggleExpanded(item.label)}
                            className="flex items-center justify-between w-full py-4 text-[17px] font-medium text-[#0A2540]"
                          >
                            {item.label}
                            <motion.div
                              animate={{ rotate: expandedItems.includes(item.label) ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-5 h-5 text-[#425466]" />
                            </motion.div>
                          </button>
                          
                          <AnimatePresence>
                            {expandedItems.includes(item.label) && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="pb-4 space-y-1">
                                  {item.children.map((child, childIndex) => (
                                    <motion.a
                                      key={child.label}
                                      href={child.href}
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: childIndex * 0.05 }}
                                      onClick={onClose}
                                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                    >
                                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#635BFF]/10 flex items-center justify-center text-[#635BFF]">
                                        {child.icon}
                                      </div>
                                      <div>
                                        <div className="text-sm font-semibold text-[#0A2540]">
                                          {child.label}
                                        </div>
                                        <div className="text-xs text-[#425466] mt-0.5">
                                          {child.description}
                                        </div>
                                      </div>
                                    </motion.a>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <a
                          href={item.href}
                          onClick={onClose}
                          className="block py-4 text-[17px] font-medium text-[#0A2540] hover:text-[#635BFF] transition-colors duration-200"
                        >
                          {item.label}
                        </a>
                      )}
                    </motion.div>
                  ))}
                </nav>
              </div>

              {/* Footer Actions */}
              <div className="p-6 border-t border-gray-100 space-y-3">
                <motion.a
                  href="#signin"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  onClick={onClose}
                  className="flex items-center justify-center w-full py-3 text-[15px] font-semibold text-[#0A2540] bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-200"
                >
                  Sign In
                </motion.a>
                <motion.a
                  href="#contact"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  onClick={onClose}
                  className="flex items-center justify-center w-full py-3 text-[15px] font-semibold text-white bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] rounded-full hover:shadow-lg hover:shadow-[#635BFF]/25 transition-all duration-300"
                >
                  Contact Sales
                </motion.a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
