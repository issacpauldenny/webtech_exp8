import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function CreateNotice() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();

    const newNotice = { title, message };
    console.log('Notice created:', newNotice);

    navigate('/');
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Create New Notice{' '}
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Title"
          margin="normal"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
        <TextField
          fullWidth
          label="Message"
          margin="normal"
          multiline
          rows={4}
          value={message}
          onChange={e => setMessage(e.target.value)}
          required
        />
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Post Notice{' '}
        </Button>{' '}
      </Box>{' '}
    </Container>
  );
}

export default CreateNotice;
