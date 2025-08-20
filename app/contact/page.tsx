"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"
import Navigation from "@/components/navigation"
import { toast } from "sonner"
import Footer from "@/components/footer"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: ["LNCT Group of Colleges", "Kalchuri Nagar, Raisen Road", "Bhopal, Madhya Pradesh - 462022", "India"],
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      details: [
        "Admissions: +91-755-2740800",
        "General Inquiry: +91-755-2740900",
        "Placement Cell: +91-755-2740850",
        "Emergency: +91-755-2740999",
      ],
    },
    {
      icon: Mail,
      title: "Email Addresses",
      details: ["admissions@lnct.ac.in", "info@lnct.ac.in", "placements@lnct.ac.in", "director@lnct.ac.in"],
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: [
        "Monday - Friday: 9:00 AM - 6:00 PM",
        "Saturday: 9:00 AM - 2:00 PM",
        "Sunday: Closed",
        "Emergency: 24/7 Available",
      ],
    },
  ]

  const departments = [
    { name: "Admissions Office", phone: "+91-755-2740800", email: "admissions@lnct.ac.in" },
    { name: "Academic Office", phone: "+91-755-2740810", email: "academics@lnct.ac.in" },
    { name: "Placement Cell", phone: "+91-755-2740850", email: "placements@lnct.ac.in" },
    { name: "Student Affairs", phone: "+91-755-2740820", email: "students@lnct.ac.in" },
    { name: "Finance Office", phone: "+91-755-2740830", email: "finance@lnct.ac.in" },
    { name: "International Office", phone: "+91-755-2740840", email: "international@lnct.ac.in" },
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast.success("Message sent successfully! We will get back to you soon.")
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        })
      } else {
        toast.error("Failed to send message. Please try again.")
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white relative">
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
              Contact Us
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get in touch with us for admissions, inquiries, or any assistance. We're here to help you succeed
            </p>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105 h-full">
                    <CardHeader className="text-center">
                      <Icon className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                      <CardTitle className="text-white">{info.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-300 text-sm text-center">
                          {detail}
                        </p>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white/5 backdrop-blur-lg border border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <MessageCircle className="w-6 h-6 mr-3 text-blue-400" />
                    Send us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-200 text-sm font-semibold mb-2">First Name</label>
                        <Input
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="Enter your first name"
                          className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-200 text-sm font-semibold mb-2">Last Name</label>
                        <Input
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Enter your last name"
                          className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-200 text-sm font-semibold mb-2">Email</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-200 text-sm font-semibold mb-2">Phone Number</label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-200 text-sm font-semibold mb-2">Subject</label>
                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="Enter message subject"
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-200 text-sm font-semibold mb-2">Message</label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Enter your message here..."
                        rows={5}
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400 resize-none"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map and Quick Contact */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Interactive Map */}
              <Card className="bg-white/5 backdrop-blur-lg border border-white/10">
                <CardContent className="p-0">
                  <div className="w-full h-64 rounded-lg overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.0234567890123!2d77.4123456789!3d23.2345678901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c428f8fd68fbd%3A0x2155716d572d4f8a!2sLNCT%20Group%20of%20Colleges!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                      width="100%"
                      height="256"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-lg"
                    ></iframe>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact */}
              <Card className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 backdrop-blur-lg border border-green-400/30">
                <CardHeader>
                  <CardTitle className="text-white">Quick Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-green-400" />
                    <span className="text-white">+91-755-2740800</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-green-400" />
                    <span className="text-white">info@lnct.ac.in</span>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white">
                    Call Now
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Department Contacts */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-blue-400 pl-4">Department Contacts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {departments.map((dept, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-white mb-4">{dept.name}</h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-blue-400" />
                          <span className="text-gray-300 text-sm">{dept.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-blue-400" />
                          <span className="text-gray-300 text-sm">{dept.email}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
