import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateNotice from './pages/CreateNotice';
import { AuthProvider } from './contexts/AuthContext';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />{' '}
            <Route path="/login" element={<Login />} />{' '}
            <Route path="/register" element={<Register />} />{' '}
            <Route path="/create-notice" element={<CreateNotice />} />{' '}
          </Routes>{' '}
        </Router>{' '}
      </AuthProvider>{' '}
    </ThemeProvider>
  );
}

export default App;
