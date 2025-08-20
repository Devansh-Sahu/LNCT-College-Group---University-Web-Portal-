"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Send, Phone, Mail } from "lucide-react"

interface EnquiryModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function EnquiryModal({ isOpen, onClose }: EnquiryModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl"
          >
            <Card className="bg-slate-900/95 backdrop-blur-lg border border-white/20">
              <CardHeader className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="absolute right-4 top-4 text-white/70 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </Button>
                <CardTitle className="text-2xl font-bold text-white">Send Enquiry</CardTitle>
                <p className="text-gray-300">Get in touch with us for admissions and course information</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-200 text-sm font-semibold mb-2">First Name *</label>
                    <Input
                      placeholder="Enter your first name"
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-200 text-sm font-semibold mb-2">Last Name *</label>
                    <Input
                      placeholder="Enter your last name"
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-200 text-sm font-semibold mb-2">Email Address *</label>
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-gray-200 text-sm font-semibold mb-2">Phone Number *</label>
                  <Input
                    type="tel"
                    placeholder="Enter your phone number"
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-gray-200 text-sm font-semibold mb-2">Course of Interest</label>
                  <Input
                    placeholder="e.g., B.Tech Computer Science"
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-gray-200 text-sm font-semibold mb-2">Message</label>
                  <Textarea
                    placeholder="Tell us about your requirements..."
                    rows={4}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400 resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                    <Send className="w-4 h-4 mr-2" />
                    Send Enquiry
                  </Button>
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/10" onClick={onClose}>
                    Cancel
                  </Button>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-gray-300 text-center mb-4">Or contact us directly:</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <div className="flex items-center space-x-2 text-gray-200">
                      <Phone className="w-4 h-4 text-blue-400" />
                      <span>+91-755-2740800</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-200">
                      <Mail className="w-4 h-4 text-blue-400" />
                      <span>admissions@lnct.ac.in</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
