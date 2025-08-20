"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, FileText, CreditCard, CheckCircle, Users, Download } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function AdmissionsPage() {
  const admissionProcess = [
    {
      step: 1,
      icon: FileText,
      title: "Application Form",
      description: "Fill out the online application form with required details",
      timeline: "March - June",
    },
    {
      step: 2,
      icon: FileText,
      title: "Document Submission",
      description: "Submit all required documents and certificates",
      timeline: "After Application",
    },
    {
      step: 3,
      icon: CreditCard,
      title: "Entrance Exam",
      description: "Appear for JEE Main/State CET or institutional exam",
      timeline: "April - May",
    },
    {
      step: 4,
      icon: Users,
      title: "Counseling",
      description: "Participate in counseling process for seat allocation",
      timeline: "June - July",
    },
    {
      step: 5,
      icon: CheckCircle,
      title: "Admission Confirmation",
      description: "Confirm admission by paying fees and completing formalities",
      timeline: "July - August",
    },
  ]

  const importantDates = [
    { event: "Application Start", date: "March 1, 2025" },
    { event: "Application Deadline", date: "June 30, 2025" },
    { event: "Entrance Exam", date: "April 15 - May 15, 2025" },
    { event: "Result Declaration", date: "May 30, 2025" },
    { event: "Counseling Start", date: "June 15, 2025" },
    { event: "Admission Confirmation", date: "July 31, 2025" },
  ]

  const handleDownload = (fileName: string) => {
    const link = document.createElement("a")
    link.href = `/documents/${fileName}`
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white relative">
      <AnimatedBackground />
      <Navigation />

      <div className="pt-20 relative z-10">
        <div className="container mx-auto px-4 py-20">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Admissions 2025</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Begin your journey towards excellence. Join LNCT Group and transform your dreams into reality
            </p>
          </motion.div>

          {/* Quick Apply Banner */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-slate-800/50 backdrop-blur-lg border border-orange-500/30">
              <CardContent className="p-8 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Applications Open for 2025-26</h2>
                <p className="text-gray-300 mb-6 text-lg">
                  Secure your future with India's leading engineering college
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg">Apply Now</Button>
                  <Button
                    variant="outline"
                    onClick={() => handleDownload("LNCT-Prospectus.pdf")}
                    className="border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-8 py-3 text-lg"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Prospectus
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Important Dates */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-orange-500 pl-4">Important Dates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {importantDates.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <Calendar className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                      <h3 className="text-lg font-bold text-white mb-2">{item.event}</h3>
                      <p className="text-orange-300 font-semibold">{item.date}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Admission Process */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-orange-500 pl-4">Admission Process</h2>
            <div className="space-y-6">
              {admissionProcess.map((process, index) => {
                const Icon = process.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-6">
                          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="text-xl font-bold text-white">
                                Step {process.step}: {process.title}
                              </h3>
                              <span className="text-orange-300 text-sm font-semibold">{process.timeline}</span>
                            </div>
                            <p className="text-gray-300">{process.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-slate-800/50 backdrop-blur-lg border border-orange-500/30">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
                <p className="text-gray-300 mb-8 text-lg">
                  Don't wait! Secure your seat at LNCT Group and build a successful career
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg">
                    Apply Online Now
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleDownload("LNCT-Admission-Guide.pdf")}
                    className="border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-8 py-3 text-lg"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Get Admission Guide
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
