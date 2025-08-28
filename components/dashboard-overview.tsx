import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, Stethoscope, Clock } from "lucide-react"
import Link from "next/link"

export function DashboardOverview() {
  const stats = [
    {
      title: "Total Patients",
      value: "1,234",
      icon: Users,
      description: "+12% from last month",
      color: "text-primary",
    },
    {
      title: "Active Doctors",
      value: "24",
      icon: Stethoscope,
      description: "3 new this month",
      color: "text-secondary",
    },
    {
      title: "Today's Appointments",
      value: "48",
      icon: Calendar,
      description: "6 pending confirmations",
      color: "text-accent",
    },
    {
      title: "Average Wait Time",
      value: "12 min",
      icon: Clock,
      description: "-3 min from last week",
      color: "text-muted-foreground",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Dashboard Overview</h2>
        <p className="text-muted-foreground">Welcome to your clinic management system</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Recent Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { patient: "John Smith", doctor: "Dr. Johnson", time: "10:00 AM", status: "Confirmed" },
                { patient: "Sarah Wilson", doctor: "Dr. Brown", time: "11:30 AM", status: "Pending" },
                { patient: "Mike Davis", doctor: "Dr. Lee", time: "2:00 PM", status: "Confirmed" },
              ].map((appointment, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{appointment.patient}</p>
                    <p className="text-sm text-muted-foreground">
                      {appointment.doctor} • {appointment.time}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      appointment.status === "Confirmed"
                        ? "bg-primary/10 text-primary"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {appointment.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              <Link href="/appointments">
                <button className="flex items-center gap-3 p-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors w-full">
                  <Calendar className="w-5 h-5" />
                  Schedule New Appointment
                </button>
              </Link>
              <button className="flex items-center gap-3 p-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors">
                <Users className="w-5 h-5" />
                Add New Patient
              </button>
              <button className="flex items-center gap-3 p-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors">
                <Stethoscope className="w-5 h-5" />
                View Doctor Schedules
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
