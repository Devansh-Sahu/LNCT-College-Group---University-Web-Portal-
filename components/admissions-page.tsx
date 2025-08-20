"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, FileText, CreditCard, CheckCircle, Users, Award } from "lucide-react"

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

  const eligibilityCriteria = [
    {
      program: "B.Tech",
      criteria: [
        "Passed 12th with Physics, Chemistry, Mathematics",
        "Minimum 50% marks in 12th (45% for SC/ST)",
        "Valid JEE Main/State CET score",
        "Age limit: 25 years (30 for SC/ST)",
      ],
    },
    {
      program: "MBA",
      criteria: [
        "Bachelor's degree in any discipline",
        "Minimum 50% marks in graduation (45% for SC/ST)",
        "Valid CAT/MAT/CMAT/State CET score",
        "Work experience preferred but not mandatory",
      ],
    },
    {
      program: "MCA",
      criteria: [
        "Bachelor's degree with Mathematics at 10+2 or graduation",
        "Minimum 50% marks in graduation (45% for SC/ST)",
        "Valid NIMCET/State CET score",
        "Basic computer knowledge required",
      ],
    },
  ]

  const scholarships = [
    {
      name: "Merit Scholarship",
      description: "For students with exceptional academic performance",
      amount: "Up to 100% fee waiver",
      criteria: "Top 5% in entrance exam",
    },
    {
      name: "Sports Scholarship",
      description: "For students with outstanding sports achievements",
      amount: "Up to 50% fee waiver",
      criteria: "State/National level sports participation",
    },
    {
      name: "Need-based Scholarship",
      description: "For economically disadvantaged students",
      amount: "Up to 75% fee waiver",
      criteria: "Family income below ₹2 lakhs per annum",
    },
    {
      name: "Girl Child Scholarship",
      description: "Special scholarship for female students",
      amount: "Up to 25% fee waiver",
      criteria: "All eligible female candidates",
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
            Admissions 2025
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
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
          <Card className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 backdrop-blur-lg border border-green-400/30">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Applications Open for 2025-26</h2>
              <p className="text-white/80 mb-6 text-lg">Secure your future with India's leading engineering college</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3 text-lg">
                  Apply Now
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg"
                >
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
          <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-blue-400 pl-4">Important Dates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {importantDates.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-blue-400/50 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <Calendar className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-white mb-2">{item.event}</h3>
                    <p className="text-blue-300 font-semibold">{item.date}</p>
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
          <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-blue-400 pl-4">Admission Process</h2>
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
                  <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-400/50 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-xl font-bold text-white">
                              Step {process.step}: {process.title}
                            </h3>
                            <span className="text-blue-300 text-sm font-semibold">{process.timeline}</span>
                          </div>
                          <p className="text-white/70">{process.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Eligibility Criteria */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-blue-400 pl-4">Eligibility Criteria</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {eligibilityCriteria.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg border border-white/10 hover:border-blue-400/50 transition-all duration-300 h-full">
                  <CardHeader>
                    <CardTitle className="text-white text-center">{program.program}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {program.criteria.map((criterion, criterionIndex) => (
                      <div key={criterionIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-white/80 text-sm">{criterion}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Scholarships */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-blue-400 pl-4">Scholarships Available</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {scholarships.map((scholarship, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 backdrop-blur-lg border border-yellow-400/30 hover:border-yellow-400/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <Award className="w-12 h-12 text-yellow-400" />
                      <div>
                        <h3 className="text-xl font-bold text-white">{scholarship.name}</h3>
                        <p className="text-yellow-300 font-semibold">{scholarship.amount}</p>
                      </div>
                    </div>
                    <p className="text-white/80 mb-3">{scholarship.description}</p>
                    <p className="text-white/70 text-sm">
                      <strong>Criteria:</strong> {scholarship.criteria}
                    </p>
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
          <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 backdrop-blur-lg border border-blue-400/30">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
              <p className="text-white/80 mb-8 text-lg">
                Don't wait! Secure your seat at LNCT Group and build a successful career
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 text-lg">
                  Apply Online Now
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg"
                >
                  Get Admission Guidance
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
