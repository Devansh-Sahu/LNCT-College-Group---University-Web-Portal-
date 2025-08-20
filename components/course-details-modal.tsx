"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Clock, Users, Award, BookOpen, Target, CheckCircle, Download } from "lucide-react"

interface CourseDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  course: {
    name: string
    duration: string
    seats: number
    accreditation: string
    category: string
  } | null
}

export default function CourseDetailsModal({ isOpen, onClose, course }: CourseDetailsModalProps) {
  if (!course) return null

  const getCourseDetails = (courseName: string) => {
    const courseData: { [key: string]: any } = {
      "Computer Science & Engineering": {
        description:
          "Comprehensive program covering software development, algorithms, data structures, and emerging technologies like AI and Machine Learning.",
        subjects: [
          "Programming Languages",
          "Data Structures",
          "Computer Networks",
          "Database Management",
          "Software Engineering",
          "Artificial Intelligence",
          "Machine Learning",
          "Web Development",
        ],
        careerOptions: [
          "Software Developer",
          "Data Scientist",
          "AI Engineer",
          "Full Stack Developer",
          "System Analyst",
          "Cybersecurity Specialist",
        ],
        averagePackage: "₹4.5-12 LPA",
        topRecruiters: ["TCS", "Infosys", "Amazon", "Microsoft", "Google", "Wipro"],
        eligibility: "10+2 with Physics, Chemistry, Mathematics (Min 50%)",
        fees: "₹1.2 Lakhs per year",
      },
      "Information Technology": {
        description:
          "Focus on information systems, software development, and IT infrastructure management with hands-on practical experience.",
        subjects: [
          "Programming",
          "Database Systems",
          "Network Security",
          "Web Technologies",
          "Mobile App Development",
          "Cloud Computing",
          "IT Project Management",
        ],
        careerOptions: [
          "IT Consultant",
          "Systems Administrator",
          "Web Developer",
          "Mobile App Developer",
          "IT Manager",
          "Cloud Architect",
        ],
        averagePackage: "₹4-10 LPA",
        topRecruiters: ["Accenture", "Capgemini", "HCL", "Tech Mahindra", "IBM", "Cognizant"],
        eligibility: "10+2 with Physics, Chemistry, Mathematics (Min 50%)",
        fees: "₹1.15 Lakhs per year",
      },
      "Electronics & Communication": {
        description:
          "Study of electronic devices, communication systems, signal processing, and embedded systems with practical lab work.",
        subjects: [
          "Electronic Circuits",
          "Digital Signal Processing",
          "Communication Systems",
          "Microprocessors",
          "VLSI Design",
          "Embedded Systems",
          "Wireless Communication",
        ],
        careerOptions: [
          "Electronics Engineer",
          "Communication Engineer",
          "VLSI Designer",
          "Embedded Systems Engineer",
          "RF Engineer",
          "Hardware Engineer",
        ],
        averagePackage: "₹3.5-8 LPA",
        topRecruiters: ["Qualcomm", "Intel", "Samsung", "Broadcom", "Texas Instruments", "Analog Devices"],
        eligibility: "10+2 with Physics, Chemistry, Mathematics (Min 50%)",
        fees: "₹1.1 Lakhs per year",
      },
      "Mechanical Engineering": {
        description:
          "Traditional engineering discipline covering design, manufacturing, thermal systems, and modern automation technologies.",
        subjects: [
          "Thermodynamics",
          "Fluid Mechanics",
          "Machine Design",
          "Manufacturing Processes",
          "CAD/CAM",
          "Robotics",
          "Automotive Engineering",
        ],
        careerOptions: [
          "Mechanical Engineer",
          "Design Engineer",
          "Production Engineer",
          "Automotive Engineer",
          "HVAC Engineer",
          "Quality Engineer",
        ],
        averagePackage: "₹3-7 LPA",
        topRecruiters: ["Tata Motors", "Mahindra", "Bajaj", "L&T", "Siemens", "Bosch"],
        eligibility: "10+2 with Physics, Chemistry, Mathematics (Min 50%)",
        fees: "₹1.05 Lakhs per year",
      },
      "Master of Business Administration": {
        description:
          "Comprehensive management program covering all aspects of business administration with specialization options.",
        subjects: [
          "Marketing Management",
          "Financial Management",
          "Human Resource Management",
          "Operations Management",
          "Strategic Management",
          "Business Analytics",
          "Entrepreneurship",
        ],
        careerOptions: [
          "Business Manager",
          "Marketing Manager",
          "HR Manager",
          "Financial Analyst",
          "Business Consultant",
          "Operations Manager",
        ],
        averagePackage: "₹5-15 LPA",
        topRecruiters: ["Deloitte", "KPMG", "PwC", "Accenture", "TCS", "Wipro"],
        eligibility: "Bachelor's degree in any discipline (Min 50%)",
        fees: "₹2 Lakhs per year",
      },
      "Master of Computer Applications": {
        description:
          "Advanced program in computer applications focusing on software development, system analysis, and IT management.",
        subjects: [
          "Advanced Programming",
          "Software Engineering",
          "Database Management",
          "Network Programming",
          "Web Technologies",
          "Mobile Computing",
          "Data Analytics",
        ],
        careerOptions: [
          "Software Developer",
          "System Analyst",
          "Database Administrator",
          "Web Developer",
          "IT Consultant",
          "Project Manager",
        ],
        averagePackage: "₹4-10 LPA",
        topRecruiters: ["TCS", "Infosys", "Wipro", "HCL", "Tech Mahindra", "Capgemini"],
        eligibility: "Bachelor's degree with Mathematics (Min 50%)",
        fees: "₹1.5 Lakhs per year",
      },
      "Bachelor of Pharmacy": {
        description:
          "Comprehensive pharmaceutical education covering drug development, manufacturing, and healthcare applications.",
        subjects: [
          "Pharmaceutical Chemistry",
          "Pharmacology",
          "Pharmaceutics",
          "Pharmacognosy",
          "Clinical Pharmacy",
          "Drug Regulatory Affairs",
          "Hospital Pharmacy",
        ],
        careerOptions: [
          "Pharmacist",
          "Drug Inspector",
          "Medical Representative",
          "Research Scientist",
          "Quality Control Analyst",
          "Regulatory Affairs Officer",
        ],
        averagePackage: "₹2.5-6 LPA",
        topRecruiters: ["Sun Pharma", "Dr. Reddy's", "Cipla", "Lupin", "Aurobindo", "Cadila"],
        eligibility: "10+2 with Physics, Chemistry, Biology/Mathematics (Min 50%)",
        fees: "₹1.8 Lakhs per year",
      },
    }

    return (
      courseData[courseName] || {
        description: "Comprehensive program designed to provide industry-relevant skills and knowledge.",
        subjects: ["Core Subjects", "Practical Labs", "Industry Projects", "Internships"],
        careerOptions: ["Industry Professional", "Consultant", "Specialist", "Manager"],
        averagePackage: "₹3-8 LPA",
        topRecruiters: ["Leading Companies", "MNCs", "Startups", "Government Organizations"],
        eligibility: "As per university norms",
        fees: "Contact for details",
      }
    )
  }

  const details = getCourseDetails(course.name)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          >
            <Card className="bg-slate-900/95 backdrop-blur-lg border border-orange-500/30">
              <CardHeader className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="absolute right-4 top-4 text-white/70 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </Button>
                <CardTitle className="text-3xl font-bold text-white pr-12">{course.name}</CardTitle>
                <div className="flex flex-wrap gap-4 mt-4">
                  <div className="flex items-center space-x-2 text-orange-300">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-orange-300">
                    <Users className="w-4 h-4" />
                    <span>{course.seats} Seats</span>
                  </div>
                  <div className="flex items-center space-x-2 text-orange-300">
                    <Award className="w-4 h-4" />
                    <span>{course.accreditation} Approved</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Description */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                    <BookOpen className="w-5 h-5 mr-2 text-orange-400" />
                    Course Overview
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{details.description}</p>
                </div>

                {/* Key Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Subjects */}
                  <div className="bg-slate-800/50 rounded-lg p-6">
                    <h4 className="text-lg font-bold text-white mb-4 flex items-center">
                      <Target className="w-5 h-5 mr-2 text-orange-400" />
                      Key Subjects
                    </h4>
                    <div className="space-y-2">
                      {details.subjects.map((subject: string, index: number) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span className="text-gray-300 text-sm">{subject}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Career Options */}
                  <div className="bg-slate-800/50 rounded-lg p-6">
                    <h4 className="text-lg font-bold text-white mb-4 flex items-center">
                      <Users className="w-5 h-5 mr-2 text-orange-400" />
                      Career Opportunities
                    </h4>
                    <div className="space-y-2">
                      {details.careerOptions.map((career: string, index: number) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-blue-400" />
                          <span className="text-gray-300 text-sm">{career}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Additional Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-lg p-4 text-center">
                    <h5 className="text-white font-bold mb-2">Average Package</h5>
                    <p className="text-green-300 font-semibold">{details.averagePackage}</p>
                  </div>
                  <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-lg p-4 text-center">
                    <h5 className="text-white font-bold mb-2">Annual Fees</h5>
                    <p className="text-blue-300 font-semibold">{details.fees}</p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-lg p-4 text-center">
                    <h5 className="text-white font-bold mb-2">Eligibility</h5>
                    <p className="text-purple-300 font-semibold text-sm">{details.eligibility}</p>
                  </div>
                  <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-lg p-4 text-center">
                    <h5 className="text-white font-bold mb-2">Duration</h5>
                    <p className="text-orange-300 font-semibold">{course.duration}</p>
                  </div>
                </div>

                {/* Top Recruiters */}
                <div className="bg-slate-800/50 rounded-lg p-6">
                  <h4 className="text-lg font-bold text-white mb-4">Top Recruiters</h4>
                  <div className="flex flex-wrap gap-3">
                    {details.topRecruiters.map((recruiter: string, index: number) => (
                      <span
                        key={index}
                        className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-sm font-semibold"
                      >
                        {recruiter}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-700">
                  <Button className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white">
                    Apply for Admission
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white bg-transparent"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Syllabus
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                    onClick={onClose}
                  >
                    Close
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
