"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Users, Award, ChevronRight, Zap, TrendingUp } from "lucide-react"

export default function CoursesPage() {
  const courses = [
    {
      category: "Engineering",
      programs: [
        { name: "Computer Science & Engineering", duration: "4 Years", seats: 180, accreditation: "NBA" },
        { name: "Information Technology", duration: "4 Years", seats: 120, accreditation: "NBA" },
        { name: "Electronics & Communication", duration: "4 Years", seats: 120, accreditation: "NBA" },
        { name: "Mechanical Engineering", duration: "4 Years", seats: 120, accreditation: "NBA" },
        { name: "Civil Engineering", duration: "4 Years", seats: 60, accreditation: "NBA" },
        { name: "Electrical Engineering", duration: "4 Years", seats: 60, accreditation: "NBA" },
        { name: "Chemical Engineering", duration: "4 Years", seats: 60, accreditation: "AICTE" },
        { name: "Biotechnology Engineering", duration: "4 Years", seats: 60, accreditation: "AICTE" },
      ],
    },
    {
      category: "Management",
      programs: [
        { name: "Master of Business Administration", duration: "2 Years", seats: 120, accreditation: "AICTE" },
        { name: "Bachelor of Business Administration", duration: "3 Years", seats: 60, accreditation: "UGC" },
        { name: "MBA in Digital Marketing", duration: "2 Years", seats: 60, accreditation: "AICTE" },
        { name: "MBA in Finance", duration: "2 Years", seats: 60, accreditation: "AICTE" },
      ],
    },
    {
      category: "Computer Applications",
      programs: [
        { name: "Master of Computer Applications", duration: "3 Years", seats: 120, accreditation: "UGC" },
        { name: "Bachelor of Computer Applications", duration: "3 Years", seats: 180, accreditation: "UGC" },
        { name: "M.Sc. Computer Science", duration: "2 Years", seats: 60, accreditation: "UGC" },
        { name: "B.Sc. Computer Science", duration: "3 Years", seats: 120, accreditation: "UGC" },
      ],
    },
    {
      category: "Pharmacy",
      programs: [
        { name: "Bachelor of Pharmacy", duration: "4 Years", seats: 100, accreditation: "PCI" },
        { name: "Master of Pharmacy", duration: "2 Years", seats: 60, accreditation: "PCI" },
        { name: "Diploma in Pharmacy", duration: "2 Years", seats: 60, accreditation: "PCI" },
      ],
    },
    {
      category: "Architecture",
      programs: [
        { name: "Bachelor of Architecture", duration: "5 Years", seats: 40, accreditation: "COA" },
        { name: "Master of Architecture", duration: "2 Years", seats: 20, accreditation: "COA" },
      ],
    },
    {
      category: "Design",
      programs: [
        { name: "Bachelor of Design", duration: "4 Years", seats: 30, accreditation: "UGC" },
        { name: "Master of Design", duration: "2 Years", seats: 20, accreditation: "UGC" },
        { name: "Fashion Design", duration: "3 Years", seats: 30, accreditation: "UGC" },
      ],
    },
  ]

  const trendingSpecializations = [
    {
      name: "Artificial Intelligence & Machine Learning",
      demand: "High",
      growth: "+45%",
      icon: "🤖",
      description: "Future of technology with AI/ML applications",
    },
    {
      name: "Data Science & Analytics",
      demand: "Very High",
      growth: "+38%",
      icon: "📊",
      description: "Extract insights from big data",
    },
    {
      name: "Cyber Security",
      demand: "Critical",
      growth: "+32%",
      icon: "🔒",
      description: "Protect digital infrastructure",
    },
    {
      name: "Internet of Things (IoT)",
      demand: "High",
      growth: "+28%",
      icon: "🌐",
      description: "Connected devices and smart systems",
    },
    {
      name: "Blockchain Technology",
      demand: "Emerging",
      growth: "+55%",
      icon: "⛓️",
      description: "Decentralized and secure transactions",
    },
    {
      name: "Cloud Computing",
      demand: "Very High",
      growth: "+35%",
      icon: "☁️",
      description: "Scalable computing infrastructure",
    },
    {
      name: "Robotics & Automation",
      demand: "High",
      growth: "+30%",
      icon: "🤖",
      description: "Automated systems and robotics",
    },
    {
      name: "Digital Marketing",
      demand: "High",
      growth: "+25%",
      icon: "📱",
      description: "Online marketing and brand building",
    },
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Academic Programs
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Comprehensive range of undergraduate and postgraduate programs designed to meet industry demands and foster
            innovation
          </p>
        </motion.div>

        {/* Trending Specializations */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4 flex items-center justify-center">
              <Zap className="w-8 h-8 text-yellow-400 mr-3" />
              Trending Specializations
            </h2>
            <p className="text-white/70">High-demand skills for the future job market</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingSpecializations.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group"
              >
                <Card className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 backdrop-blur-lg border border-blue-400/30 hover:border-blue-400/60 transition-all duration-300 transform hover:scale-105 h-full">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">{spec.icon}</div>
                    <h3 className="text-lg font-bold text-white mb-2">{spec.name}</h3>
                    <p className="text-white/70 text-sm mb-4">{spec.description}</p>
                    <div className="flex justify-between items-center">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          spec.demand === "Very High"
                            ? "bg-red-500/20 text-red-300"
                            : spec.demand === "High"
                              ? "bg-orange-500/20 text-orange-300"
                              : spec.demand === "Critical"
                                ? "bg-purple-500/20 text-purple-300"
                                : "bg-blue-500/20 text-blue-300"
                        }`}
                      >
                        {spec.demand}
                      </span>
                      <div className="flex items-center text-green-400 text-sm">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {spec.growth}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Courses by Category */}
        {courses.map((category, categoryIndex) => (
          <motion.div
            key={category.category}
            className="mb-16"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-blue-400 pl-4">{category.category}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.programs.map((program, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105 group-hover:shadow-lg group-hover:shadow-blue-500/25 h-full">
                    <CardHeader>
                      <CardTitle className="text-white group-hover:text-blue-400 transition-colors duration-300">
                        {program.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-2 text-white/70">
                        <Clock className="w-4 h-4" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-white/70">
                        <Users className="w-4 h-4" />
                        <span>{program.seats} Seats</span>
                      </div>
                      <div className="flex items-center space-x-2 text-white/70">
                        <Award className="w-4 h-4" />
                        <span>{program.accreditation} Approved</span>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white transition-all duration-300">
                        Learn More
                        <ChevronRight className="ml-2 w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="bg-gradient-to-r from-orange-900/50 to-red-900/50 backdrop-blur-lg border border-orange-400/30">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
              <p className="text-white/80 mb-8 text-lg">
                Join thousands of successful alumni who started their careers at LNCT Group
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-3 text-lg">
                  Apply Now
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg"
                >
                  Download Brochure
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
