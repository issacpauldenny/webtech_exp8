import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Registered with:', { name, email, password });
        navigate('/login');
    };

    return ( <
        Container maxWidth = "sm"
        sx = {
            { mt: 5 } } >
        <
        Typography variant = "h4"
        gutterBottom > Register < /Typography> <
        Box component = "form"
        onSubmit = { handleSubmit } >
        <
        TextField fullWidth label = "Name"
        margin = "normal"
        value = { name }
        onChange = {
            (e) => setName(e.target.value) }
        required /
        >
        <
        TextField fullWidth label = "Email"
        margin = "normal"
        type = "email"
        value = { email }
        onChange = {
            (e) => setEmail(e.target.value) }
        required /
        >
        <
        TextField fullWidth label = "Password"
        margin = "normal"
        type = "password"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value) }
        required /
        >
        <
        Button type = "submit"
        variant = "contained"
        sx = {
            { mt: 2 } } >
        Register <
        /Button> <
        /Box> <
        /Container>
    );
}

export default Register;