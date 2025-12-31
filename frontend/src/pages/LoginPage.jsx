import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { 
  Button, TextField, Container, Typography, Box, Alert, 
  Avatar, Link, Paper, Grid, InputAdornment, IconButton
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { motion } from 'framer-motion';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            const { token, role } = response.data;
            localStorage.setItem('token', token);
            if (role === 'admin') {
                navigate('/admin-dashboard');
            } else {
                navigate('/student-dashboard');
            }
        } catch (err) {
            const errorMessage = err.response?.data?.msg || 'An error occurred during login.';
            setError(errorMessage);
        }
    };

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };


    const containerVariants = {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { 
        opacity: 1, 
        scale: 1, 
        transition: { 
          duration: 0.5, 
          when: "beforeChildren", 
          staggerChildren: 0.2 
        }
      },
    };

    const itemVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: { y: 0, opacity: 1 },
    };

    return (
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '100vh',
            background: 'linear-gradient(45deg, #1a1a2e 30%, #16213e 90%)',
          }}
        >
            <Container component="main" maxWidth="xs">
                <motion.div variants={containerVariants} initial="hidden" animate="visible">
                    <Paper 
                        elevation={6} 
                        sx={{ 
                            display: 'flex', 
                            flexDirection: 'column', 
                            alignItems: 'center',
                            padding: 4,
                            borderRadius: 2,
                            backgroundColor: 'background.paper',
                        }}
                    >
                        <motion.div variants={itemVariants}>
                            <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}><LockOutlinedIcon /></Avatar>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <Typography component="h1" variant="h5">Sign In</Typography>
                        </motion.div>
                        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 3, width: '100%' }}>
                            <motion.div variants={itemVariants}>
                                <TextField margin="normal" required fullWidth id="email" label="Email Address" name="email" autoComplete="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
                            </motion.div>
                            <motion.div variants={itemVariants}>
                                <TextField 
                                    margin="normal" 
                                    required 
                                    fullWidth 
                                    name="password" 
                                    label="Password" 
                                    type={showPassword ? 'text' : 'password'} 
                                    id="password" 
                                    autoComplete="current-password" 
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)} 
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton aria-label="toggle password visibility" onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword} edge="end">
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </motion.div>
                            {error && <motion.div variants={itemVariants}><Alert severity="error" sx={{ width: '100%', mt: 2 }}>{error}</Alert></motion.div>}
                            <motion.div variants={itemVariants}>
                                <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>Sign In</Button>
                            </motion.div>
                            <Grid container justifyContent="flex-end">
                                <Grid item>
                                    <Link component={RouterLink} to="/register" variant="body2">{"Don't have an account? Sign Up"}</Link>
                                </Grid>
                            </Grid>
                        </Box>
                    </Paper>
                </motion.div>
            </Container>
        </Box>
    );
};

export default LoginPage;