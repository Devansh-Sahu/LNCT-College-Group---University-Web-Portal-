"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  ChevronRight,
  Award,
  Users,
  BookOpen,
  TrendingUp,
  Star,
  Building,
  GraduationCap,
  Trophy,
  Target,
  Calendar,
  ArrowRight,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import EnquiryModal from "@/components/enquiry-modal"

export default function HomePage() {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false)

  const stats = [
    { icon: Users, label: "Students", value: "15,000+" },
    { icon: BookOpen, label: "Courses", value: "50+" },
    { icon: Award, label: "Placements", value: "95%" },
    { icon: TrendingUp, label: "Highest Package", value: "₹1.12 Cr" },
  ]

  const highlights = [
    "NAAC A+ Accredited",
    "NBA Approved Programs",
    "Industry Partnerships",
    "State-of-the-art Labs",
    "Expert Faculty",
    "Research Excellence",
  ]

  const newsAndBlogs = [
    {
      id: 1,
      title: "LNCT Students Win National Hackathon 2024",
      excerpt:
        "Our Computer Science students secured first place in the prestigious National Coding Championship with their innovative AI-powered healthcare solution...",
      date: "December 15, 2024",
      category: "Achievement",
      image: "/news/hackathon-winners.png",
      readTime: "3 min read",
    },
    {
      id: 2,
      title: "New AI & Machine Learning Lab Inaugurated",
      excerpt:
        "State-of-the-art AI lab with latest GPU clusters, NVIDIA workstations and advanced research facilities now open for students and faculty research...",
      date: "December 10, 2024",
      category: "Infrastructure",
      image: "/news/ai-ml-lab.png",
      readTime: "5 min read",
    },
    {
      id: 3,
      title: "Industry Partnership with Microsoft India",
      excerpt:
        "LNCT Group signs comprehensive MoU with Microsoft for curriculum development, Azure cloud training, and student internship programs...",
      date: "December 5, 2024",
      category: "Partnership",
      image: "/news/microsoft-partnership.png",
      readTime: "4 min read",
    },
    {
      id: 4,
      title: "Record Breaking Placement Season 2024",
      excerpt:
        "95% placement rate achieved with highest package of ₹1.12 Crore at Amazon, setting new benchmarks in Central India's engineering education...",
      date: "November 30, 2024",
      category: "Placements",
      image: "/news/placement-celebration.png",
      readTime: "6 min read",
    },
  ]

  const reviews = [
    {
      name: "Shreya Sahu",
      year: "2024",
      campus: "LNCT",
      branch: "CSE-IOT",
      company: "Accenture",
      package: "₹4.5 LPA",
      review:
        "I'm truly thankful to LNCT and the TNP Cell for their constant support and guidance, which helped me secure offers from both Accenture and Capgemini.",
      rating: 5,
      companyLogo: "/company-logos/accenture.png",
    },
    {
      name: "Praveen Patel",
      year: "2024",
      campus: "LNCT",
      branch: "CSE-AIML",
      company: "TCS (Digital)",
      package: "₹7 LPA",
      review:
        "I am immensely grateful to share that I have been placed at Tata Consultancy Services (TCS) for their prestigious Digital Role.",
      rating: 5,
      companyLogo: "/company-logos/tcs.png",
    },
    {
      name: "Rahul Sharma",
      year: "2023",
      campus: "LNCT&S",
      company: "Amazon",
      package: "₹1.12 Cr",
      review:
        "LNCT provided me with excellent technical foundation and industry exposure. The placement support was outstanding.",
      rating: 5,
      companyLogo: "/company-logos/amazon.png",
    },
    {
      name: "Priya Patel",
      year: "2022",
      campus: "LNCTE",
      company: "Microsoft",
      package: "₹45 LPA",
      review: "The faculty and infrastructure at LNCT are world-class. Great environment for learning and growth.",
      rating: 5,
      companyLogo: "/company-logos/microsoft.png",
    },
    {
      name: "Amit Kumar",
      year: "2023",
      campus: "LNCTU",
      company: "Google",
      package: "₹65 LPA",
      review: "LNCT's curriculum is industry-aligned and the research opportunities are excellent.",
      rating: 5,
      companyLogo: "/company-logos/google.png",
    },
  ]

  const quickInfo = [
    {
      title: "Our Courses",
      description: "50+ programs across Engineering, Management, Pharmacy, and more",
      action: "View All Courses",
      href: "/courses",
      icon: BookOpen,
    },
    {
      title: "Placements",
      description: "95% placement rate with top companies like Amazon, Microsoft, Google",
      action: "View Placements",
      href: "/placements",
      icon: Award,
    },
    {
      title: "Campus Facilities",
      description: "World-class infrastructure with modern labs and research centers",
      action: "Explore Facilities",
      href: "/facilities",
      icon: Building,
    },
    {
      title: "Admissions 2025",
      description: "Applications open for 2025-26 academic session",
      action: "Apply Now",
      href: "/admissions",
      icon: GraduationCap,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* No.1 Institute Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
              className="mb-6"
            >
              <div className="inline-flex items-center bg-orange-500 text-white px-6 py-3 rounded-full shadow-lg">
                <Trophy className="w-6 h-6 mr-2" />
                <span className="font-bold text-lg">No.1 Private Institute in Central India</span>
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 text-white"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              LNCT GROUP
            </motion.h1>

            <motion.p
              className="text-2xl md:text-3xl text-orange-300 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Shaping Tomorrow's Engineers Today
            </motion.p>

            {/* Highlight Package */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mb-8"
            >
              <div className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-orange-600 text-black px-8 py-4 rounded-full shadow-xl">
                <Target className="w-8 h-8 mr-3" />
                <div className="text-left">
                  <div className="text-2xl font-bold">₹1.12 CRORE</div>
                  <div className="text-sm font-semibold">Highest Package at Amazon</div>
                </div>
              </div>
            </motion.div>

            <motion.p
              className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              Leading engineering education in Central India with cutting-edge technology, world-class infrastructure,
              and industry-aligned curriculum preparing students for global careers.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <Button
                onClick={() => setIsEnquiryModalOpen(true)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Apply Now
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-8 py-4 text-lg rounded-lg transition-all duration-300 transform hover:scale-105 bg-transparent"
                >
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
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
                  <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <Icon className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                      <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
                      <p className="text-gray-300">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Campus Images Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Our Beautiful Campus
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-64 rounded-lg overflow-hidden shadow-xl"
            >
              <Image
                src="/gallery/lnct-campus-exterior.jpeg"
                alt="LNCT Main Campus"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white text-xl font-bold">Main Campus</h3>
                  <p className="text-gray-200">Lakshmi Narain College of Technology</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-64 rounded-lg overflow-hidden shadow-xl"
            >
              <Image
                src="/gallery/computer-lab-students.jpeg"
                alt="LNCT Computer Lab"
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white text-xl font-bold">Modern Computer Labs</h3>
                  <p className="text-gray-200">State-of-the-art Learning Environment</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Info Section with Hover Animations */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Explore LNCT
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {quickInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group relative"
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105 overflow-hidden relative">
                    <CardContent className="p-8 relative">
                      {/* Animated Background Elements */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                        initial={false}
                        animate={{
                          background: [
                            "radial-gradient(circle at 20% 50%, #f97316 0%, transparent 50%)",
                            "radial-gradient(circle at 80% 50%, #f97316 0%, transparent 50%)",
                            "radial-gradient(circle at 50% 20%, #f97316 0%, transparent 50%)",
                            "radial-gradient(circle at 50% 80%, #f97316 0%, transparent 50%)",
                          ],
                        }}
                        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      />

                      <div className="flex items-start space-x-4 relative z-10">
                        <motion.div
                          className="w-16 h-16 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0 relative overflow-hidden"
                          whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                          transition={{ duration: 0.5 }}
                        >
                          <Icon className="w-8 h-8 text-white relative z-10" />
                        </motion.div>

                        <div className="flex-1">
                          <motion.h3
                            className="text-2xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors duration-300"
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            {info.title}
                          </motion.h3>
                          <motion.p
                            className="text-gray-300 mb-4"
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2, delay: 0.1 }}
                          >
                            {info.description}
                          </motion.p>
                          <Link href={info.href}>
                            <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2, delay: 0.2 }}>
                              <Button className="bg-orange-500 hover:bg-orange-600 text-white group-hover:shadow-lg group-hover:shadow-orange-500/25 transition-all duration-300">
                                {info.action}
                                <motion.div whileHover={{ x: 3 }} transition={{ duration: 0.2 }}>
                                  <ChevronRight className="ml-2 w-4 h-4" />
                                </motion.div>
                              </Button>
                            </motion.div>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* News and Blogs Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Latest News & Updates</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Stay updated with the latest happenings, achievements, and announcements from LNCT Group
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {newsAndBlogs.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105 overflow-hidden h-full">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={news.image || "/placeholder.svg"}
                      alt={news.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {news.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{news.date}</span>
                      </div>
                      <span>{news.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-orange-400 transition-colors duration-300 line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-3">{news.excerpt}</p>
                    <Button variant="ghost" className="text-orange-400 hover:text-orange-300 p-0 h-auto font-semibold">
                      Read More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg">
              View All News & Updates
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section with Company Logos */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Student Success Stories
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105 h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-orange-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-300 mb-4 italic">"{review.review}"</p>
                    <div className="border-t border-slate-700 pt-4">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-1">
                          <Image
                            src={review.companyLogo || "/placeholder.svg"}
                            alt={`${review.company} logo`}
                            width={40}
                            height={40}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-white">{review.name}</h4>
                          <p className="text-orange-300 font-semibold">{review.company}</p>
                        </div>
                      </div>
                      <p className="text-green-400 font-bold">{review.package}</p>
                      <p className="text-gray-400 text-sm">
                        {review.branch && `${review.branch} • `}
                        {review.campus} • Class of {review.year}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Why Choose LNCT?
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 hover:border-orange-500/40 transition-all duration-300 transform hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                      <h3 className="text-xl font-semibold text-white">{highlight}</h3>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal isOpen={isEnquiryModalOpen} onClose={() => setIsEnquiryModalOpen(false)} />
    </div>
  )
}
