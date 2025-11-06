import React, { useState, useEffect } from 'react';
import { Container, Grid, Typography, Box } from '@mui/material';
import NoticeCard from '../components/NoticeCard';
import { getNotices } from '../services/api';

function Home() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await getNotices();
      setNotices(response.data);
    } catch (err) {
      setError('Failed to fetch notices');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Typography> Loading... </Typography>;
  if (error) return <Typography color="error"> {error} </Typography>;

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          Digital Notice Board{' '}
        </Typography>{' '}
        <Typography variant="subtitle1" color="text.secondary">
          Stay updated with the latest announcements{' '}
        </Typography>{' '}
      </Box>
      <Grid container spacing={3}>
        {' '}
        {notices.map(notice => (
          <Grid item xs={12} md={6} key={notice._id}>
            <NoticeCard notice={notice} />{' '}
          </Grid>
        ))}{' '}
      </Grid>{' '}
    </Container>
  );
}

export default Home;
