"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ZoomIn, Download, Share2 } from "lucide-react"
import Image from "next/image"
import AnimatedBackground from "@/components/animated-background"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function GalleryPage() {
  const galleryImages = [
    {
      id: 1,
      title: "Hostel Building",
      category: "Campus",
      src: "/gallery/main-building.jpeg",
      description: "Modern multi-story academic building with contemporary architecture and landscaped grounds",
    },
    {
      id: 2,
      title: "Modern Library Study Area",
      category: "Facilities",
      src: "/gallery/library-study.jpeg",
      description: "Spacious library with comfortable seating and conducive study environment for students",
    },
    {
      id: 3,
      title: "Advanced Research Laboratory",
      category: "Labs",
      src: "/gallery/research-lab-microscope.jpeg",
      description: "Well-equipped laboratory with modern microscopes and research equipment for scientific studies",
    },
    {
      id: 4,
      title: "Main Auditorium Session",
      category: "Facilities",
      src: "/gallery/auditorium-session.jpeg",
      description: "Large capacity auditorium hosting academic sessions and student gatherings",
    },
    {
      id: 5,
      title: "LNCT Campus Exterior View",
      category: "Campus",
      src: "/gallery/lnct-campus-exterior.jpeg",
      description: "Beautiful campus exterior showcasing the Lakshmi Narain College of Technology building",
    },
    {
      id: 6,
      title: "Computer Laboratory",
      category: "Labs",
      src: "/gallery/computer-lab-students.jpeg",
      description: "Modern computer lab with students working on latest technology and software applications",
    },
  ]

  const categories = ["All", "Campus", "Labs", "Facilities"]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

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
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Campus Gallery</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our world-class infrastructure, modern facilities, and vibrant campus life
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            className="flex justify-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex space-x-4 bg-slate-800/50 backdrop-blur-lg rounded-lg p-2 border border-slate-700">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "ghost"}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-lg transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-orange-500 text-white"
                      : "text-gray-300 hover:text-white hover:bg-slate-700"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105 overflow-hidden">
                  <div className="relative overflow-hidden">
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.title}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-none"
                          >
                            <ZoomIn className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-none"
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-none"
                          >
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {image.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors duration-300">
                      {image.title}
                    </h3>
                    <p className="text-gray-300 text-sm">{image.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Virtual Tour Section */}
          <motion.div
            className="mt-20 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-slate-800/50 backdrop-blur-lg border border-orange-500/30">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold text-white mb-4">Take a Virtual Tour</h2>
                <p className="text-gray-300 mb-8 text-lg">
                  Experience our campus from anywhere in the world with our immersive 360° virtual tour
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg">
                    Start Virtual Tour
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleDownload("LNCT-Campus-Map.pdf")}
                    className="border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-8 py-3 text-lg"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Campus Map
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
