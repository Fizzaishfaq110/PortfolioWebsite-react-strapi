import { useEffect, useState } from 'react'
import { getProjects } from '../api/client'
import { Grid, Card, CardMedia, CardContent, Typography, Button, CircularProgress, Box } from '@mui/material'
import { ArrowOutward } from '@mui/icons-material'

export default function Projects() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getProjects()
      .then((arr) => { setItems(arr); setLoading(false) })
      .catch((err) => {
        setError('Failed to load projects.')
        setLoading(false)
      })
  }, [])

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>
  if (error) return <Typography color="error">{error}</Typography>
  if (!items.length) return <Typography>No projects yet</Typography>

  return (
    <Box>
      <Typography variant="h3" sx={{ mb: 5, fontWeight: 'bold', color: '#000' }}>
        My Projects
      </Typography>
      <Grid container spacing={4}>
        {items.map((project) => {
          let imageUrl = null
          if (project?.image) {
            if (typeof project.image === 'string') {
              imageUrl = project.image
            } else if (project.image?.url) {
              imageUrl = project.image.url
            }
          }
          
          if (imageUrl && !imageUrl.startsWith('http')) {
            imageUrl = `http://localhost:1337${imageUrl}`
          }
          
          return (
            <Grid item xs={12} sm={12} md={6} key={project.id}>
              <Card 
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  borderRadius: 3,
                  border: '2px solid #b5b5b5ff',
                  overflow: 'hidden',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                    transform: 'translateY(-8px)'
                  }
                }}
              >
                {imageUrl && (
                  <CardMedia
                    component="img"
                    height="350"
                    image={imageUrl.startsWith('http') ? imageUrl : `http://localhost:1337${imageUrl}`}
                    alt={project?.title || 'Project'}
                    sx={{ 
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease-in-out',
                      '&:hover': { transform: 'scale(1.05)' }
                    }}
                  />
                )}
                <CardContent sx={{ 
                  flexGrow: 1, 
                  display: 'flex', 
                  flexDirection: 'column',
                  p: 3
                }}>
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      mb: 2, 
                      fontWeight: 600,
                      color: '#000'
                    }}
                  >
                    {project?.title || 'Project'}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      mb: 3, 
                      flexGrow: 1,
                      color: '#666',
                      lineHeight: 1.7
                    }}
                  >
                    {project?.summary}
                  </Typography>
                  {project?.url && (
                    <Button 
                      endIcon={<ArrowOutward sx={{ fontSize: '1rem' }} />}
                      href={project.url} 
                      target="_blank" 
                      rel="noreferrer"
                      variant="contained"
                      sx={{
                        backgroundColor: '#62214e',
                        color: '#fff',
                        padding: '10px 24px',
                        fontSize: '1rem',
                        fontWeight: 600,
                        textTransform: 'none',
                        borderRadius: 2,
                        '&:hover': {
                          backgroundColor: '#333'
                        }
                      }}
                    >
                      View Project
                    </Button>
                  )}
                </CardContent>
              </Card>
            </Grid>
          )
        })}
      </Grid>
    </Box>
  )
}
