import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Grid,
  TextField,
  Select,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Button,
  Typography,
  Divider,
} from "@mui/material";
import { DatePicker, TimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const doctors = [
  { name: "Dr. Rao", department: "Cardiology" },
  { name: "Dr. Meera", department: "Dermatology" },
  { name: "Dr. Arjun", department: "Pediatrics" },
];
const departments = ["Cardiology", "Dermatology", "Pediatrics", "General Medicine"];

export default function App() {
  const [form, setForm] = useState({
    patientName: "",
    phone: "",
    doctor: "",
    department: "",
    date: null,
    time: null,
    visitType: "New",
    consent: false,
  });
  const [appointments, setAppointments] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };
  const handleDateChange = (value) => setForm((f) => ({ ...f, date: value }));
  const handleTimeChange = (value) => setForm((f) => ({ ...f, time: value }));

  const isValid =
    form.patientName &&
    form.phone &&
    form.doctor &&
    form.department &&
    form.date &&
    form.time &&
    form.visitType &&
    form.consent;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    setAppointments((prev) => [...prev, { ...form }]);
    setForm({
      patientName: "",
      phone: "",
      doctor: "",
      department: "",
      date: null,
      time: null,
      visitType: "New",
      consent: false,
    });
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #b3c8e6 0%, #e6f2ff 100%)",
          py: 6,
        }}
      >
        {/* Main Heading Outside Card */}
        <Grid container justifyContent="center">
          <Grid item xs={12} md={7}>
            <Typography
              variant="h4"
              color="primary"
              fontWeight={700}
              textAlign="center"
              mb={3}
            >
              Doctor Appointment Booking
            </Typography>
            <Card elevation={6} sx={{ borderRadius: 4 }}>
              <CardContent>
                <form onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    {/* Top 3 fields */}
                    <Grid item xs={12}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={4}>
                          <TextField
                            label="Patient Name"
                            name="patientName"
                            fullWidth
                            required
                            value={form.patientName}
                            onChange={handleChange}
                          />
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <TextField
                            label="Phone Number"
                            name="phone"
                            fullWidth
                            required
                            value={form.phone}
                            onChange={handleChange}
                          />
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <Select
                            label="Doctor"
                            name="doctor"
                            fullWidth
                            required
                            value={form.doctor}
                            onChange={handleChange}
                            displayEmpty
                          >
                            <MenuItem value="">Select Doctor</MenuItem>
                            {doctors.map((d) => (
                              <MenuItem key={d.name} value={d.name}>
                                {d.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </Grid>
                      </Grid>
                    </Grid>

                    {/* Divider */}
                    <Grid item xs={12}>
                      <Divider sx={{ my: 1 }} />
                    </Grid>

                    {/* Bottom 3 fields */}
                    <Grid item xs={12}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={4}>
                          <Select
                            label="Department"
                            name="department"
                            fullWidth
                            required
                            value={form.department}
                            onChange={handleChange}
                            displayEmpty
                          >
                            <MenuItem value="">Select Department</MenuItem>
                            {departments.map((dep) => (
                              <MenuItem key={dep} value={dep}>
                                {dep}
                              </MenuItem>
                            ))}
                          </Select>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <DatePicker
                            label="Date"
                            value={form.date}
                            onChange={handleDateChange}
                            disablePast
                            renderInput={(params) => (
                              <TextField {...params} required fullWidth />
                            )}
                          />
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <TimePicker
                            label="Time"
                            value={form.time}
                            onChange={handleTimeChange}
                            renderInput={(params) => (
                              <TextField {...params} required fullWidth />
                            )}
                          />
                        </Grid>
                      </Grid>
                    </Grid>

                    {/* Visit Type and Consent */}
                    <Grid item xs={12} md={7}>
                      <RadioGroup row name="visitType" value={form.visitType} onChange={handleChange}>
                        <FormControlLabel
                          value="New"
                          control={<Radio />}
                          label="New"
                        />
                        <FormControlLabel
                          value="Follow-up"
                          control={<Radio />}
                          label="Follow-up"
                        />
                      </RadioGroup>
                    </Grid>
                    <Grid item xs={12} md={5}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            name="consent"
                            checked={form.consent}
                            onChange={handleChange}
                            required
                          />
                        }
                        label="I agree to clinic policies"
                      />
                    </Grid>
                  </Grid>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={!isValid}
                    sx={{ mt: 2, borderRadius: 3 }}
                  >
                    Book Appointment
                  </Button>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Appointments section */}
        <Grid container mt={5} justifyContent="center">
          <Grid item xs={12}>
            <Typography
              variant="h6"
              color="primary"
              fontWeight={500}
              textAlign="center"
              mb={2}
            >
              Appointments
            </Typography>
            <Grid container spacing={2} justifyContent="center">
              {appointments.map((appt, idx) => (
                <Grid item xs={12} sm={8} md={6} key={idx}>
                  <Card elevation={3} sx={{ borderRadius: 3, background: "#e6f2ff", width: '60%', mx: "auto" }}>
                    <CardContent sx={{ p: 1 }}>
                      <Typography variant="subtitle2" color="primary" fontWeight={600}>
                        {appt.doctor}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {appt.department} — {appt.visitType}
                      </Typography>
                      <Typography sx={{ fontSize: 14 }}>
                        {appt.patientName} ({appt.phone})
                      </Typography>
                      <Typography sx={{ fontSize: 12 }}>
                        {dayjs(appt.date).format("YYYY-MM-DD")}, {dayjs(appt.time).format("HH:mm")}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
              {appointments.length === 0 && (
                <Typography color="white" textAlign="center" mt={4} width="100%">
                  No appointments booked yet.
                </Typography>
              )}
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </LocalizationProvider>
  );
}
