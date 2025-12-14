import { useState } from 'react'
import { submitContact } from '../api/client'
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
} from '@mui/material'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    const res = await submitContact(form)
    setSubmitting(false)
    if (res.ok) {
      setStatus('Thanks! I will reply soon.')
      setForm({ name: '', email: '', message: '' })
    } else {
      setStatus(res.error || 'Failed to submit.')
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: '100%',
          maxWidth: 420,
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ textAlign: 'center', fontWeight: 600 }}
        >
          Contact
        </Typography>

        <Typography
          variant="body2"
          sx={{ textAlign: 'center', color: 'text.secondary', mb: 3 }}
        >
          Feel free to reach out — I’ll get back to you soon.
        </Typography>

        <Box
          component="form"
          onSubmit={onSubmit}
          sx={{ display: 'grid', gap: 2 }}
        >
          <TextField
            name="name"
            label="Name"
            value={form.name}
            onChange={onChange}
            fullWidth
            required
          />
          <TextField
            name="email"
            label="Email"
            type="email"
            value={form.email}
            onChange={onChange}
            fullWidth
            required
          />
          <TextField
            name="message"
            label="Message"
            value={form.message}
            onChange={onChange}
            multiline
            rows={4}
            fullWidth
            required
          />

          <Button
            type="submit"
            size="large"
            sx={{
              mt: 1,
              py: 1.2,
              fontWeight: 600,
              backgroundColor: '#62214e',
              color: '#fff',
              borderRadius: 2,
              '&:hover': {
                backgroundColor: '#4a193b',
              },
            }}
            disabled={submitting}
          >
            {submitting ? 'Sending…' : 'Send Message'}
          </Button>
        </Box>

        {status && (
          <Typography
            sx={{ mt: 3, textAlign: 'center' }}
            color="text.secondary"
          >
            {status}
          </Typography>
        )}
      </Paper>
    </Box>
  )
}
