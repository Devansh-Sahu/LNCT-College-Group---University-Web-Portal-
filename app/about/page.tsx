"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Award, Users, BookOpen, Globe, Target, Eye, Heart, Download } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"
import Navigation from "@/components/navigation"
import Image from "next/image"
import Footer from "@/components/footer"

export default function AboutPage() {
  const milestones = [
    {
      year: "1994",
      event: "LNCT Group Founded",
      description: "Established with a vision to provide quality technical education",
    },
    {
      year: "2000",
      event: "First Engineering Batch",
      description: "Graduated first batch of engineers with 100% placement",
    },
    {
      year: "2005",
      event: "NAAC Accreditation",
      description: "Received NAAC A+ accreditation for academic excellence",
    },
    { year: "2010", event: "Research Center", description: "Established dedicated research and development center" },
    { year: "2015", event: "International Partnerships", description: "Formed partnerships with global universities" },
    {
      year: "2020",
      event: "Digital Transformation",
      description: "Implemented cutting-edge digital learning platforms",
    },
    {
      year: "2024",
      event: "30 Years of Excellence",
      description: "Celebrating three decades of educational leadership",
    },
  ]

  const leadership = [
    {
      name: "Dr. J.N. Choukse",
      position: "Chairman & Founder",
      description: "Visionary leader with 30+ years in education",
      image: "/leadership/jn-choukse.jpeg",
    },
    {
      name: "Dr. Anupam Choukse",
      position: "Executive Director",
      description: "Leading innovation in technical education",
      image: "/leadership/anupam-choukse.jpeg",
    },
    {
      name: "Dr. Shewta Choukse",
      position: "Executive Director",
      description: "Ensuring operational excellence and strategic development",
      image: "/leadership/shewta-choukse.jpeg",
    },
  ]

  const achievements = [
    { icon: Award, title: "NAAC A+ Accredited", description: "Highest grade in academic assessment" },
    { icon: Users, title: "50,000+ Alumni", description: "Successful graduates worldwide" },
    { icon: BookOpen, title: "50+ Programs", description: "Diverse academic offerings" },
    { icon: Globe, title: "Global Partnerships", description: "International collaborations" },
  ]

  const handleDownload = (fileName: string) => {
    // Create a download link for the file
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About LNCT Group
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Three decades of educational excellence, innovation, and commitment to shaping future leaders
            </p>
          </motion.div>

          {/* Campus Images */}
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative h-64 rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/gallery/main-building.jpeg"
                  alt="LNCT Main Building"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-white text-xl font-bold">Hostel Building</h3>
                    <p className="text-gray-200">Modern Infrastructure & Architecture</p>
                  </div>
                </div>
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/gallery/library-study.jpeg"
                  alt="LNCT Library"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-white text-xl font-bold">Modern Library</h3>
                    <p className="text-gray-200">Conducive Learning Environment</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Vision, Mission, Values */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 backdrop-blur-lg border border-blue-400/30">
              <CardHeader>
                <Eye className="w-12 h-12 text-blue-400 mb-4" />
                <CardTitle className="text-white">Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  To be a globally recognized institution of higher learning, fostering innovation, research, and
                  holistic development of students to meet the challenges of the 21st century.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-lg border border-purple-400/30">
              <CardHeader>
                <Target className="w-12 h-12 text-purple-400 mb-4" />
                <CardTitle className="text-white">Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  To provide quality technical education, promote research and innovation, and develop industry-ready
                  professionals with strong ethical values and social responsibility.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 backdrop-blur-lg border border-green-400/30">
              <CardHeader>
                <Heart className="w-12 h-12 text-green-400 mb-4" />
                <CardTitle className="text-white">Values</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Excellence in education, integrity in conduct, innovation in approach, inclusivity in practice, and
                  commitment to sustainable development and social welfare.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-blue-400 pl-4">Our Achievements</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105 text-center">
                      <CardContent className="p-6">
                        <Icon className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-white mb-2">{achievement.title}</h3>
                        <p className="text-gray-300 text-sm">{achievement.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-blue-400 pl-4">Our Journey</h2>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className="flex-1">
                    <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-400/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-lg">{milestone.year}</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white mb-2">{milestone.event}</h3>
                            <p className="text-gray-300">{milestone.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Leadership */}
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-blue-400 pl-4">Leadership Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {leadership.map((leader, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                        <Image
                          src={leader.image || "/placeholder.svg"}
                          alt={leader.name}
                          width={128}
                          height={128}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{leader.name}</h3>
                      <p className="text-blue-300 font-semibold mb-3">{leader.position}</p>
                      <p className="text-gray-300 text-sm">{leader.description}</p>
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
            <Card className="bg-gradient-to-r from-orange-900/50 to-red-900/50 backdrop-blur-lg border border-orange-400/30">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold text-white mb-4">Join Our Legacy</h2>
                <p className="text-gray-300 mb-8 text-lg">
                  Be part of our continuing story of excellence and innovation in technical education
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={() => handleDownload("LNCT-Brochure.pdf")}
                    className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-3 text-lg"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Brochure
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleDownload("LNCT-Prospectus.pdf")}
                    className="border-white text-orange-500 hover:bg-white hover:text-black px-8 py-3 text-lg"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Prospectus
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
