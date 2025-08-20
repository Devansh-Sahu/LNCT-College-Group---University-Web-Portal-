"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wifi, Car, Utensils, Dumbbell, BookOpen, Microscope, Cpu, Wrench } from "lucide-react"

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
    {
      icon: Car,
      title: "Transportation",
      description: "Convenient transportation services connecting to major city areas",
      features: ["Bus Service", "Multiple Routes", "Safe Travel", "Regular Schedule"],
    },
    {
      icon: Wifi,
      title: "Wi-Fi Campus",
      description: "High-speed internet connectivity across the entire campus",
      features: ["Campus-wide Coverage", "High-Speed Internet", "Secure Network", "24/7 Support"],
    },
  ]

  const hostelFacilities = [
    "Comfortable Accommodation",
    "Mess Facilities",
    "Recreation Rooms",
    "Study Areas",
    "Laundry Services",
    "Security Systems",
    "Medical Facilities",
    "Wi-Fi Connectivity",
  ]

  const medicalFacilities = [
    "On-campus Health Center",
    "Qualified Medical Staff",
    "Emergency Services",
    "Regular Health Checkups",
    "Pharmacy",
    "Ambulance Service",
    "Health Insurance",
    "Mental Health Support",
  ]

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
            style={{ fontFamily: "Orbitron, monospace" }}
          >
            World-Class Facilities
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto" style={{ fontFamily: "Rajdhani, sans-serif" }}>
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
                <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 group-hover:shadow-lg group-hover:shadow-cyan-500/25 h-full">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle
                      className="text-white group-hover:text-cyan-400 transition-colors duration-300"
                      style={{ fontFamily: "Rajdhani, sans-serif" }}
                    >
                      {facility.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-white/70">{facility.description}</p>
                    <div className="space-y-2">
                      {facility.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full"></div>
                          <span className="text-white/80 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Hostel Facilities */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl font-bold text-white mb-8 border-l-4 border-cyan-400 pl-4"
            style={{ fontFamily: "Orbitron, monospace" }}
          >
            Hostel Facilities
          </h2>
          <Card className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 backdrop-blur-lg border border-green-400/30">
            <CardContent className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {hostelFacilities.map((facility, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <p className="text-white font-semibold" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                      {facility}
                    </p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Medical Facilities */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl font-bold text-white mb-8 border-l-4 border-cyan-400 pl-4"
            style={{ fontFamily: "Orbitron, monospace" }}
          >
            Medical & Health Facilities
          </h2>
          <Card className="bg-gradient-to-r from-red-900/50 to-pink-900/50 backdrop-blur-lg border border-red-400/30">
            <CardContent className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {medicalFacilities.map((facility, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-red-400 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <p className="text-white font-semibold" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                      {facility}
                    </p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 backdrop-blur-lg border border-purple-400/30">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Orbitron, monospace" }}>
                Experience Our Campus
              </h2>
              <p className="text-white/80 mb-8 text-lg">
                Visit our campus to experience these world-class facilities firsthand
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white px-8 py-3 text-lg">
                  Schedule Campus Visit
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg"
                >
                  Download Facilities Brochure
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
