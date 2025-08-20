"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Utensils, Dumbbell, BookOpen, Microscope, Cpu, Wrench, Download } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function FacilitiesPage() {
  const facilities = [
    {
      icon: BookOpen,
      title: "Central Library",
      description: "Modern library with over 1 lakh books, digital resources, and 24/7 access",
      features: ["Digital Library", "Research Journals", "Study Rooms", "Wi-Fi Enabled"],
    },
    {
      icon: Microscope,
      title: "Research Labs",
      description: "State-of-the-art laboratories for cutting-edge research and development",
      features: ["Advanced Equipment", "Research Facilities", "PhD Programs", "Industry Collaboration"],
    },
    {
      icon: Cpu,
      title: "Computer Centers",
      description: "High-performance computing facilities with latest software and hardware",
      features: ["1000+ Computers", "Latest Software", "High-Speed Internet", "24/7 Access"],
    },
    {
      icon: Wrench,
      title: "Engineering Workshops",
      description: "Fully equipped workshops for hands-on learning and practical training",
      features: ["Modern Machinery", "Safety Equipment", "Expert Supervision", "Industry Standards"],
    },
    {
      icon: Dumbbell,
      title: "Sports Complex",
      description: "Comprehensive sports facilities for physical fitness and recreation",
      features: ["Indoor Stadium", "Swimming Pool", "Gymnasium", "Outdoor Courts"],
    },
    {
      icon: Utensils,
      title: "Dining Facilities",
      description: "Hygienic and nutritious food options with multiple cuisines",
      features: ["Multiple Canteens", "Healthy Menu", "Affordable Prices", "Special Diets"],
    },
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">World-Class Facilities</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience excellence with our state-of-the-art infrastructure and comprehensive facilities designed for
              holistic development
            </p>
          </motion.div>

          {/* Main Facilities */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {facilities.map((facility, index) => {
              const Icon = facility.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105 h-full">
                    <CardHeader>
                      <div className="w-16 h-16 bg-orange-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-white group-hover:text-orange-400 transition-colors duration-300">
                        {facility.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-300">{facility.description}</p>
                      <div className="space-y-2">
                        {facility.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                            <span className="text-gray-300 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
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
                <h2 className="text-3xl font-bold text-white mb-4">Experience Our Campus</h2>
                <p className="text-gray-300 mb-8 text-lg">
                  Visit our campus to experience these world-class facilities firsthand
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg">
                    Schedule Campus Visit
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleDownload("LNCT-Facilities-Brochure.pdf")}
                    className="border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-8 py-3 text-lg"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Facilities Brochure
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
