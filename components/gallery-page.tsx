"use client"

import { useState } from "react"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ZoomIn, Download, Share2 } from "lucide-react"
import Image from "next/image"

export default function GalleryPage() {
  const galleryImages = [
    {
      id: 1,
      title: "Modern Campus Architecture",
      category: "Campus",
      src: "/placeholder.svg?height=400&width=600",
      description: "State-of-the-art academic buildings with contemporary design",
    },
    {
      id: 2,
      title: "Advanced Computer Laboratory",
      category: "Labs",
      src: "/placeholder.svg?height=400&width=600",
      description: "High-tech computer lab with latest hardware and software",
    },
    {
      id: 3,
      title: "Engineering Workshop",
      category: "Facilities",
      src: "/placeholder.svg?height=400&width=600",
      description: "Well-equipped mechanical engineering workshop",
    },
    {
      id: 4,
      title: "Central Library",
      category: "Campus",
      src: "/placeholder.svg?height=400&width=600",
      description: "Spacious library with extensive collection of books and digital resources",
    },
    {
      id: 5,
      title: "Research Laboratory",
      category: "Labs",
      src: "/placeholder.svg?height=400&width=600",
      description: "Advanced research facility for innovation and development",
    },
    {
      id: 6,
      title: "Student Recreation Center",
      category: "Facilities",
      src: "/placeholder.svg?height=400&width=600",
      description: "Modern recreation center for student activities and sports",
    },
    {
      id: 7,
      title: "Auditorium Complex",
      category: "Campus",
      src: "/placeholder.svg?height=400&width=600",
      description: "Large auditorium for events, seminars, and cultural programs",
    },
    {
      id: 8,
      title: "Electronics Lab",
      category: "Labs",
      src: "/placeholder.svg?height=400&width=600",
      description: "Sophisticated electronics and communication laboratory",
    },
    {
      id: 9,
      title: "Hostel Accommodation",
      category: "Facilities",
      src: "/placeholder.svg?height=400&width=600",
      description: "Comfortable hostel facilities with modern amenities",
    },
    {
      id: 10,
      title: "Sports Complex",
      category: "Facilities",
      src: "/placeholder.svg?height=400&width=600",
      description: "Comprehensive sports complex with multiple playing fields",
    },
    {
      id: 11,
      title: "Innovation Hub",
      category: "Labs",
      src: "/placeholder.svg?height=400&width=600",
      description: "Dedicated space for startups and innovation projects",
    },
    {
      id: 12,
      title: "Green Campus",
      category: "Campus",
      src: "/placeholder.svg?height=400&width=600",
      description: "Eco-friendly campus with lush green landscapes",
    },
  ]

  const categories = ["All", "Campus", "Labs", "Facilities"]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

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
            Campus Gallery
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto" style={{ fontFamily: "Rajdhani, sans-serif" }}>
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
          <div className="flex space-x-4 bg-white/5 backdrop-blur-lg rounded-lg p-2 border border-white/10">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "ghost"}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/25"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
                style={{ fontFamily: "Rajdhani, sans-serif" }}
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
              <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 overflow-hidden">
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
                    <span className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {image.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3
                    className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300"
                    style={{ fontFamily: "Rajdhani, sans-serif" }}
                  >
                    {image.title}
                  </h3>
                  <p className="text-white/70 text-sm">{image.description}</p>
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
          <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 backdrop-blur-lg border border-blue-400/30">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Orbitron, monospace" }}>
                Take a Virtual Tour
              </h2>
              <p className="text-white/80 mb-8 text-lg">
                Experience our campus from anywhere in the world with our immersive 360° virtual tour
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 text-lg">
                  Start Virtual Tour
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg"
                >
                  Download Campus Map
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
