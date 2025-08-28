"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Calendar, Clock, User, Phone, Mail, MapPin, FileText, Edit3, CalendarDays } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

const appointments = [
  {
    id: 1,
    patientName: "John Smith",
    doctorName: "Dr. Sarah Johnson",
    date: "2024-01-26",
    time: "10:00 AM",
    status: "Confirmed",
    reason: "Regular Checkup",
  },
  {
    id: 2,
    patientName: "Sarah Wilson",
    doctorName: "Dr. Michael Brown",
    date: "2024-01-26",
    time: "11:30 AM",
    status: "Pending",
    reason: "Follow-up",
  },
  {
    id: 3,
    patientName: "Mike Davis",
    doctorName: "Dr. Emily Lee",
    date: "2024-01-26",
    time: "2:00 PM",
    status: "Confirmed",
    reason: "Skin Consultation",
  },
  {
    id: 4,
    patientName: "Lisa Johnson",
    doctorName: "Dr. David Wilson",
    date: "2024-01-27",
    time: "9:00 AM",
    status: "Confirmed",
    reason: "Joint Pain",
  },
  {
    id: 5,
    patientName: "Robert Brown",
    doctorName: "Dr. Sarah Johnson",
    date: "2024-01-27",
    time: "3:30 PM",
    status: "Cancelled",
    reason: "Heart Checkup",
  },
]

export function AppointmentList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false)
  const [rescheduleData, setRescheduleData] = useState({
    date: "",
    time: "",
    reason: "",
  })

  const filteredAppointments = appointments.filter(
    (appointment) =>
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.reason.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleViewDetails = (appointment: any) => {
    setSelectedAppointment(appointment)
    setIsDetailsOpen(true)
  }

  const handleReschedule = (appointment: any) => {
    setSelectedAppointment(appointment)
    setRescheduleData({
      date: appointment.date,
      time: appointment.time,
      reason: appointment.reason,
    })
    setIsRescheduleOpen(true)
  }

  const handleRescheduleSubmit = () => {
    console.log("Rescheduling appointment:", selectedAppointment?.id, rescheduleData)
    setIsRescheduleOpen(false)
    setSelectedAppointment(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Appointments</h2>
          <p className="text-muted-foreground">Manage and view all appointments</p>
        </div>
        <Link href="/appointments">
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Schedule New Appointment
          </Button>
        </Link>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search appointments by patient, doctor, or reason..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid gap-4">
        {filteredAppointments.map((appointment) => (
          <Card key={appointment.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{appointment.patientName}</h3>
                    <p className="text-sm text-muted-foreground">{appointment.doctorName}</p>
                  </div>
                </div>
                <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
              </div>

              <div className="grid gap-3 md:grid-cols-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {new Date(appointment.date).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {appointment.time}
                </div>
                <div className="text-sm text-muted-foreground">Reason: {appointment.reason}</div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleViewDetails(appointment)}>
                  View Details
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleReschedule(appointment)}>
                  Reschedule
                </Button>
                {appointment.status === "Pending" && <Button size="sm">Confirm</Button>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No appointments found</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm ? "Try adjusting your search terms" : "No appointments scheduled yet"}
            </p>
            <Link href="/appointments">
              <Button>Schedule First Appointment</Button>
            </Link>
          </CardContent>
        </Card>
      )}

      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Appointment Details
            </DialogTitle>
          </DialogHeader>

          {selectedAppointment && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedAppointment.patientName}</h3>
                    <p className="text-muted-foreground">{selectedAppointment.doctorName}</p>
                  </div>
                </div>
                <Badge className={getStatusColor(selectedAppointment.status)}>{selectedAppointment.status}</Badge>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Appointment Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        {new Date(selectedAppointment.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{selectedAppointment.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{selectedAppointment.reason}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">patient@email.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">123 Main St, City, State</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Additional Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Patient has no known allergies. Previous visit showed normal vital signs. Follow-up recommended in 6
                    months for routine checkup.
                  </p>
                </CardContent>
              </Card>

              <div className="flex gap-2 pt-4">
                <Button onClick={() => handleReschedule(selectedAppointment)}>
                  <Edit3 className="w-4 h-4 mr-2" />
                  Reschedule
                </Button>
                <Button variant="outline" onClick={() => setIsDetailsOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={isRescheduleOpen} onOpenChange={setIsRescheduleOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5" />
              Reschedule Appointment
            </DialogTitle>
          </DialogHeader>

          {selectedAppointment && (
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-1">{selectedAppointment.patientName}</h4>
                <p className="text-sm text-muted-foreground">{selectedAppointment.doctorName}</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reschedule-date">New Date</Label>
                  <Input
                    id="reschedule-date"
                    type="date"
                    value={rescheduleData.date}
                    onChange={(e) => setRescheduleData((prev) => ({ ...prev, date: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reschedule-time">New Time</Label>
                  <Select
                    value={rescheduleData.time}
                    onValueChange={(value) => setRescheduleData((prev) => ({ ...prev, time: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9:00 AM">9:00 AM</SelectItem>
                      <SelectItem value="9:30 AM">9:30 AM</SelectItem>
                      <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                      <SelectItem value="10:30 AM">10:30 AM</SelectItem>
                      <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                      <SelectItem value="11:30 AM">11:30 AM</SelectItem>
                      <SelectItem value="2:00 PM">2:00 PM</SelectItem>
                      <SelectItem value="2:30 PM">2:30 PM</SelectItem>
                      <SelectItem value="3:00 PM">3:00 PM</SelectItem>
                      <SelectItem value="3:30 PM">3:30 PM</SelectItem>
                      <SelectItem value="4:00 PM">4:00 PM</SelectItem>
                      <SelectItem value="4:30 PM">4:30 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reschedule-reason">Reason (Optional)</Label>
                  <Textarea
                    id="reschedule-reason"
                    placeholder="Reason for rescheduling..."
                    value={rescheduleData.reason}
                    onChange={(e) => setRescheduleData((prev) => ({ ...prev, reason: e.target.value }))}
                    rows={3}
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleRescheduleSubmit} className="flex-1">
                  Confirm Reschedule
                </Button>
                <Button variant="outline" onClick={() => setIsRescheduleOpen(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
