'use client';

import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
    Container, Box, Typography, TextField, Button,
    Paper, Link, Stack, InputAdornment, Alert
} from '@mui/material';
import EmailOutlineIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { LoginAction } from '@/app/data/auth/login/login-data';
// Import your LoginAction here
// import { LoginAction } from "@/app/actions/auth"; 

// Validation Schema
const loginSchema = Yup.object({
    email: Yup.string().email('Invalid email address').required('Required'),
    password: Yup.string().required('Required'),
});

export default function LoginPage() {
    const [serverError, setServerError] = React.useState<string | null>(null);

    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },
        validationSchema: loginSchema,
        onSubmit: async (values) => {
            setServerError(null); // Clear previous errors

            // Example of calling your server action
            const result = await LoginAction(values);
            if (result?.error) {
                setServerError(result.error);
            }
            console.log("Login values:", values);
        },
    });

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: '#f0f2f5'
            }}
        >
            <Container maxWidth="xs">
                <Paper
                    elevation={4}
                    sx={{
                        p: 4,
                        borderRadius: 4,
                        textAlign: 'center',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.08)'
                    }}
                >
                    <Box
                        sx={{
                            width: 56, height: 56, bgcolor: 'primary.main',
                            borderRadius: '50%', display: 'inline-flex',
                            alignItems: 'center', justifyContent: 'center', mb: 2
                        }}
                    >
                        <LockOutlinedIcon sx={{ color: 'white' }} />
                    </Box>

                    <Typography variant="h5" fontWeight="700" gutterBottom>
                        Welcome Back
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={3}>
                        Please enter your details to sign in
                    </Typography>

                    {serverError && (
                        <Alert severity="error" sx={{ mb: 2, textAlign: 'left' }}>
                            {serverError}
                        </Alert>
                    )}

                    <form onSubmit={formik.handleSubmit}>
                        <Stack spacing={2.5}>
                            <TextField
                                fullWidth
                                id="email"
                                name="email"
                                label="Email Address"
                                variant="outlined"
                                type="email"
                                placeholder="example@example.com"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.email && Boolean(formik.errors.email)}
                                helperText={formik.touched.email && formik.errors.email}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailOutlineIcon fontSize="small" color="action" />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            <TextField
                                fullWidth
                                id="password"
                                name="password"
                                label="Password"
                                variant="outlined"
                                type="password"
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.password && Boolean(formik.errors.password)}
                                helperText={formik.touched.password && formik.errors.password}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockOutlinedIcon fontSize="small" color="action" />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                type="submit"
                                disableElevation
                                disabled={formik.isSubmitting}
                                sx={{
                                    py: 1.5,
                                    borderRadius: 2,
                                    textTransform: 'none',
                                    fontSize: '1rem',
                                    fontWeight: 'bold'
                                }}
                            >
                                {formik.isSubmitting ? 'Signing in...' : 'Sign In'}
                            </Button>
                        </Stack>
                    </form>

                    <Box sx={{ mt: 3 }}>
                        <Typography variant="body2" color="text.secondary">
                            Don't have an account?{' '}
                            <Link href="/auth/register" underline="hover" sx={{ fontWeight: 'bold' }}>
                                Sign up
                            </Link>
                        </Typography>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
}