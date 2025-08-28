"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Phone, Mail, Calendar } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Cardiology",
    experience: "15 years",
    phone: "+1 (555) 123-4567",
    email: "sarah.johnson@mediclinic.com",
    availability: "Mon-Fri 9AM-5PM",
    image: "/professional-doctor-woman.png",
  },
  {
    id: 2,
    name: "Dr. Michael Brown",
    specialty: "Pediatrics",
    experience: "12 years",
    phone: "+1 (555) 234-5678",
    email: "michael.brown@mediclinic.com",
    availability: "Mon-Wed, Fri 8AM-4PM",
    image: "/professional-doctor-man.png",
  },
  {
    id: 3,
    name: "Dr. Emily Lee",
    specialty: "Dermatology",
    experience: "8 years",
    phone: "+1 (555) 345-6789",
    email: "emily.lee@mediclinic.com",
    availability: "Tue-Thu 10AM-6PM",
    image: "/professional-doctor-woman-asian.png",
  },
  {
    id: 4,
    name: "Dr. David Wilson",
    specialty: "Orthopedics",
    experience: "20 years",
    phone: "+1 (555) 456-7890",
    email: "david.wilson@mediclinic.com",
    availability: "Mon-Fri 7AM-3PM",
    image: "/professional-doctor-man-senior.png",
  },
]

export function DoctorDirectory() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Doctor Directory</h2>
        <p className="text-muted-foreground">Browse our medical professionals</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search doctors by name or specialty..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4">
                <img
                  src={doctor.image || "/placeholder.svg"}
                  alt={doctor.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto"
                />
              </div>
              <CardTitle className="text-foreground">{doctor.name}</CardTitle>
              <Badge variant="secondary" className="w-fit mx-auto">
                {doctor.specialty}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  {doctor.phone}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  {doctor.email}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {doctor.availability}
                </div>
              </div>
              <div className="pt-2">
                <p className="text-sm text-muted-foreground mb-3">Experience: {doctor.experience}</p>
                <Link href="/appointments">
                  <Button className="w-full" size="sm">
                    Schedule Appointment
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
