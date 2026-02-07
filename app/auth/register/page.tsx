'use client'; // Formik requires client-side interactivity

import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
    Container, Box, Typography, TextField, Button,
    Paper, Link, Stack, InputAdornment,
    Alert
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import EmailOutlineIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { RegisterAction } from '@/app/data/auth/register/register-data';

// Validation Schema
const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email address').required('Required'),
    password: Yup.string().min(6, 'Must be at least 6 characters').required('Required'),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords must match')
        .required('Required'),
});

export default function RegisterPage() {

    const [serverError, setServerError] = React.useState<string | null>(null);
    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            setServerError("")
            const result = await RegisterAction(values);

            // If the server action returns an error (e.g., user exists)
            if (result?.error) {
                setServerError(result.error);
            }
        },
    });

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f0f2f5' }}>
            <Container maxWidth="xs">
                <Paper elevation={4} sx={{ p: 4, borderRadius: 4, textAlign: 'center' }}>

                    <Box sx={{ width: 56, height: 56, bgcolor: 'primary.main', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                        <PersonOutlineIcon sx={{ color: 'white', fontSize: 32 }} />
                    </Box>

                    <Typography variant="h5" fontWeight="700" gutterBottom>Create Account</Typography>
                    <Typography variant="body2" color="text.secondary" mb={3}>Join us to start managing your tasks.</Typography>
                    {serverError && (
                        <Alert severity="error" sx={{ mb: 2, textAlign: 'left' }}>
                            {serverError}
                        </Alert>
                    )}
                    <form onSubmit={formik.handleSubmit}>
                        <Stack spacing={2}>
                            <TextField
                                fullWidth
                                id="email"
                                name="email"
                                label="Email Address"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.email && Boolean(formik.errors.email)}
                                helperText={formik.touched.email && formik.errors.email}
                                InputProps={{
                                    startAdornment: <InputAdornment position="start"><EmailOutlineIcon fontSize="small" /></InputAdornment>,
                                }}
                            />

                            <TextField
                                fullWidth
                                id="password"
                                name="password"
                                label="Password"
                                type="password"
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.password && Boolean(formik.errors.password)}
                                helperText={formik.touched.password && formik.errors.password}
                                InputProps={{
                                    startAdornment: <InputAdornment position="start"><LockOutlinedIcon fontSize="small" /></InputAdornment>,
                                }}
                            />

                            <TextField
                                fullWidth
                                id="confirmPassword"
                                name="confirmPassword"
                                label="Confirm Password"
                                type="password"
                                value={formik.values.confirmPassword}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
                                helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
                                InputProps={{
                                    startAdornment: <InputAdornment position="start"><LockOutlinedIcon fontSize="small" /></InputAdornment>,
                                }}
                            />

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                type="submit"
                                disabled={formik.isSubmitting}
                                sx={{ py: 1.5, mt: 1, borderRadius: 2, fontWeight: 'bold', textTransform: 'none' }}
                            >
                                {formik.isSubmitting ? 'Registering...' : 'Sign Up'}
                            </Button>
                        </Stack>
                    </form>

                    <Box sx={{ mt: 3 }}>
                        <Typography variant="body2" color="text.secondary">
                            Already have an account? <Link href="/auth/login" underline="hover" sx={{ fontWeight: 'bold' }}>Login here</Link>
                        </Typography>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
}