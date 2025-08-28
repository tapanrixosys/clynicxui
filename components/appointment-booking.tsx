"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CalendarIcon, Clock, User, ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { useState } from "react"

const appointments = [
  {
    id: 1,
    patient: "John Smith",
    doctor: "Dr. Sarah Johnson",
    date: "2024-01-26",
    time: "10:00 AM",
    type: "Consultation",
    status: "Confirmed",
  },
  {
    id: 2,
    patient: "Sarah Wilson",
    doctor: "Dr. Michael Brown",
    date: "2024-01-26",
    time: "11:30 AM",
    type: "Follow-up",
    status: "Pending",
  },
  {
    id: 3,
    patient: "Mike Davis",
    doctor: "Dr. Emily Lee",
    date: "2024-01-27",
    time: "2:00 PM",
    type: "Check-up",
    status: "Confirmed",
  },
]

const generateCalendarDays = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startingDayOfWeek = firstDay.getDay()

  const days = []

  // Add empty cells for days before the first day of the month
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null)
  }

  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day)
  }

  return days
}

const timeSlots = [
  { time: "9:00 AM", available: true },
  { time: "9:30 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "10:30 AM", available: true },
  { time: "11:00 AM", available: true },
  { time: "11:30 AM", available: false },
  { time: "2:00 PM", available: true },
  { time: "2:30 PM", available: true },
  { time: "3:00 PM", available: true },
  { time: "3:30 PM", available: false },
  { time: "4:00 PM", available: true },
  { time: "4:30 PM", available: true },
]

export function AppointmentBooking() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedDoctor, setSelectedDoctor] = useState("")
  const [step, setStep] = useState(1) // 1: Select Date, 2: Select Time, 3: Patient Details

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
    setSelectedDate(null)
  }

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const calendarDays = generateCalendarDays(currentDate.getFullYear(), currentDate.getMonth())

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Schedule Appointment</h2>
        <p className="text-muted-foreground">Book your appointment in 3 easy steps</p>
      </div>

      <div className="flex items-center justify-center space-x-4 mb-8">
        {[1, 2, 3].map((stepNum) => (
          <div key={stepNum} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= stepNum ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {stepNum}
            </div>
            <span className={`ml-2 text-sm ${step >= stepNum ? "text-foreground" : "text-muted-foreground"}`}>
              {stepNum === 1 ? "Select Date" : stepNum === 2 ? "Choose Time" : "Patient Details"}
            </span>
            {stepNum < 3 && <div className="w-8 h-px bg-muted mx-4" />}
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className={`lg:col-span-2 ${step !== 1 ? "opacity-50" : ""}`}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5" />
                Select Date
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-lg font-medium min-w-[140px] text-center">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </span>
                <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {dayNames.map((day) => (
                <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day, index) => (
                <Button
                  key={index}
                  variant={selectedDate === day ? "default" : "ghost"}
                  className={`h-12 p-0 ${!day ? "invisible" : ""} ${
                    day &&
                    day < new Date().getDate() &&
                    currentDate.getMonth() === new Date().getMonth() &&
                    currentDate.getFullYear() === new Date().getFullYear()
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                  onClick={() => {
                    if (day && step === 1) {
                      setSelectedDate(day)
                      setStep(2)
                    }
                  }}
                  disabled={
                    !day ||
                    (day < new Date().getDate() &&
                      currentDate.getMonth() === new Date().getMonth() &&
                      currentDate.getFullYear() === new Date().getFullYear())
                  }
                >
                  {day}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {step >= 2 && (
          <Card className={step !== 2 ? "opacity-50" : ""}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Available Times
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {selectedDate && `${monthNames[currentDate.getMonth()]} ${selectedDate}, ${currentDate.getFullYear()}`}
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((slot) => (
                  <Button
                    key={slot.time}
                    variant={selectedTime === slot.time ? "default" : "outline"}
                    size="sm"
                    className={`${!slot.available ? "opacity-50 cursor-not-allowed" : ""}`}
                    disabled={!slot.available || step !== 2}
                    onClick={() => {
                      if (slot.available && step === 2) {
                        setSelectedTime(slot.time)
                        setStep(3)
                      }
                    }}
                  >
                    {slot.time}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {step >= 3 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Patient Details
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Appointment:{" "}
              {selectedDate && `${monthNames[currentDate.getMonth()]} ${selectedDate}, ${currentDate.getFullYear()}`} at{" "}
              {selectedTime}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="patient-name">Patient Name</Label>
                <Input id="patient-name" placeholder="Enter patient name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="patient-phone">Phone Number</Label>
                <Input id="patient-phone" placeholder="Enter phone number" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="doctor-select">Select Doctor</Label>
              <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a doctor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dr-johnson">Dr. Sarah Johnson - Cardiology</SelectItem>
                  <SelectItem value="dr-brown">Dr. Michael Brown - Pediatrics</SelectItem>
                  <SelectItem value="dr-lee">Dr. Emily Lee - Dermatology</SelectItem>
                  <SelectItem value="dr-wilson">Dr. David Wilson - Orthopedics</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="appointment-type">Appointment Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select appointment type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="consultation">Consultation</SelectItem>
                  <SelectItem value="follow-up">Follow-up</SelectItem>
                  <SelectItem value="check-up">Check-up</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea id="notes" placeholder="Any additional notes or symptoms..." rows={3} />
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
              <Button className="flex-1">
                <Plus className="w-4 h-4 mr-2" />
                Confirm Appointment
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
