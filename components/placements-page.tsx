"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Award, Users, Building, Star } from "lucide-react"

export default function PlacementsPage() {
  const companies = [
    { name: "TCS", logo: "/placeholder.svg?height=80&width=120", packages: "₹3.5-7.2 LPA" },
    { name: "Infosys", logo: "/placeholder.svg?height=80&width=120", packages: "₹3.2-6.8 LPA" },
    { name: "Cognizant", logo: "/placeholder.svg?height=80&width=120", packages: "₹4.1-8.5 LPA" },
    { name: "Capgemini", logo: "/placeholder.svg?height=80&width=120", packages: "₹3.8-7.8 LPA" },
    { name: "Wipro", logo: "/placeholder.svg?height=80&width=120", packages: "₹3.5-7.2 LPA" },
    { name: "Amazon", logo: "/placeholder.svg?height=80&width=120", packages: "₹15-112 LPA" },
    { name: "Microsoft", logo: "/placeholder.svg?height=80&width=120", packages: "₹12-45 LPA" },
    { name: "Google", logo: "/placeholder.svg?height=80&width=120", packages: "₹18-65 LPA" },
    { name: "IBM", logo: "/placeholder.svg?height=80&width=120", packages: "₹4.5-12 LPA" },
    { name: "Accenture", logo: "/placeholder.svg?height=80&width=120", packages: "₹4.2-9.5 LPA" },
    { name: "HCL", logo: "/placeholder.svg?height=80&width=120", packages: "₹3.8-8.2 LPA" },
    { name: "Tech Mahindra", logo: "/placeholder.svg?height=80&width=120", packages: "₹3.6-7.8 LPA" },
  ]

  const stats = [
    { icon: TrendingUp, label: "Placement Rate", value: "95%", color: "from-green-400 to-emerald-600" },
    { icon: Award, label: "Highest Package", value: "₹1.12 Cr", color: "from-yellow-400 to-orange-600" },
    { icon: Users, label: "Students Placed", value: "2,500+", color: "from-blue-400 to-cyan-600" },
    { icon: Building, label: "Partner Companies", value: "500+", color: "from-purple-400 to-pink-600" },
  ]

  const topPlacements = [
    { name: "Rahul Sharma", company: "Amazon", package: "₹1.12 Cr", role: "Software Development Engineer" },
    { name: "Priya Patel", company: "Microsoft", package: "₹45 LPA", role: "Product Manager" },
    { name: "Amit Kumar", company: "Google", package: "₹65 LPA", role: "Data Scientist" },
    { name: "Sneha Gupta", company: "Goldman Sachs", package: "₹38 LPA", role: "Quantitative Analyst" },
    { name: "Vikash Singh", company: "Adobe", package: "₹42 LPA", role: "UX Designer" },
  ]

  const placementProcess = [
    {
      step: 1,
      title: "Pre-Placement Training",
      description: "Comprehensive training on aptitude, technical skills, and soft skills",
    },
    { step: 2, title: "Resume Building", description: "Professional resume creation and portfolio development" },
    { step: 3, title: "Mock Interviews", description: "Practice sessions with industry experts and HR professionals" },
    { step: 4, title: "Company Visits", description: "On-campus recruitment drives by top companies" },
    { step: 5, title: "Final Selection", description: "Interview process and final placement confirmation" },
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
            Placements
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto" style={{ fontFamily: "Rajdhani, sans-serif" }}>
            Connecting talent with opportunity - Our students secure positions at leading global companies
          </p>
        </motion.div>

        {/* Highlight Banner */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Card className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 backdrop-blur-lg border border-yellow-400/30 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-orange-400/10"></div>
            <CardContent className="p-12 text-center relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
              >
                <Star className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
              </motion.div>
              <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "Orbitron, monospace" }}>
                Record Breaking Achievement
              </h2>
              <p className="text-2xl text-yellow-300 mb-2">
                Highest Package: <span className="font-bold">₹1.12 Crore</span>
              </p>
              <p className="text-lg text-white/80">Secured by our Computer Science student at Amazon</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105">
                  <CardContent className="p-6 text-center">
                    <div
                      className={`w-16 h-16 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center mx-auto mb-4`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "Orbitron, monospace" }}>
                      {stat.value}
                    </h3>
                    <p className="text-white/70" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Top Placements */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl font-bold text-white mb-8 border-l-4 border-cyan-400 pl-4"
            style={{ fontFamily: "Orbitron, monospace" }}
          >
            Top Placements 2024
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topPlacements.map((placement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105">
                  <CardContent className="p-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold text-xl">
                          {placement.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                        {placement.name}
                      </h3>
                      <p className="text-cyan-300 font-semibold mb-1">{placement.company}</p>
                      <p className="text-green-400 font-bold text-lg mb-2">{placement.package}</p>
                      <p className="text-white/70 text-sm">{placement.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Partner Companies */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl font-bold text-white mb-8 border-l-4 border-cyan-400 pl-4"
            style={{ fontFamily: "Orbitron, monospace" }}
          >
            Our Recruitment Partners
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 group-hover:shadow-lg group-hover:shadow-cyan-500/25">
                  <CardContent className="p-4 text-center">
                    <div className="w-full h-16 bg-white/10 rounded-lg flex items-center justify-center mb-3">
                      <span className="text-white font-bold text-lg">{company.name}</span>
                    </div>
                    <p className="text-cyan-300 text-sm font-semibold">{company.packages}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Placement Process */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl font-bold text-white mb-8 border-l-4 border-cyan-400 pl-4"
            style={{ fontFamily: "Orbitron, monospace" }}
          >
            Placement Process
          </h2>
          <div className="space-y-6">
            {placementProcess.map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-400/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-6">
                      <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">{process.step}</span>
                      </div>
                      <div>
                        <h3
                          className="text-xl font-bold text-white mb-2"
                          style={{ fontFamily: "Rajdhani, sans-serif" }}
                        >
                          {process.title}
                        </h3>
                        <p className="text-white/70">{process.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
          <Card className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 backdrop-blur-lg border border-green-400/30">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Orbitron, monospace" }}>
                Ready to Launch Your Career?
              </h2>
              <p className="text-white/80 mb-8 text-lg">
                Join our placement program and get placed in top companies with attractive packages
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3 text-lg">
                  Register for Placements
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg"
                >
                  View Placement Statistics
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
