import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

function NoticeCard({ title, message, date }) {
  return (
    <Card
      sx={{
        mb: 2,
        boxShadow: 3,
        borderRadius: 2,
        backgroundColor: '#f9f9f9',
      }}
    >
      <CardContent>
        <Typography variant="h6" color="primary" gutterBottom>
          {' '}
          {title}{' '}
        </Typography>{' '}
        <Typography variant="body1" sx={{ mb: 1 }}>
          {' '}
          {message}{' '}
        </Typography>{' '}
        <Typography variant="caption" color="text.secondary">
          {' '}
          {new Date(date).toLocaleString()}{' '}
        </Typography>{' '}
      </CardContent>{' '}
    </Card>
  );
}

export default NoticeCard;
