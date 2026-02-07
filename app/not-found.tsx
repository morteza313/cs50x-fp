"use client";
import Link from 'next/link';
import {
    Container, Box, Typography, Button, Paper
} from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import HomeIcon from '@mui/icons-material/Home';

export default function NotFound() {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: '#f0f2f5', // Consistent background
                textAlign: 'center'
            }}
        >
            <Container maxWidth="xs">
                <Paper
                    elevation={4}
                    sx={{
                        p: 6,
                        borderRadius: 4,
                        boxShadow: '0 8px 32px rgba(0,0,0,0.08)'
                    }}
                >
                    {/* Large Error Icon */}
                    <Box
                        sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 3,
                            color: 'warning.main'
                        }}
                    >
                        <ErrorOutlineIcon sx={{ fontSize: 80 }} />
                    </Box>

                    <Typography variant="h2" fontWeight="800" gutterBottom>
                        404
                    </Typography>

                    <Typography variant="h6" fontWeight="600" color="text.primary" gutterBottom>
                        Page Not Found
                    </Typography>

                    <Typography variant="body2" color="text.secondary" mb={4}>
                        Sorry! The page you are looking for doesn't exist or has been moved.
                    </Typography>

                    <Button
                        component={Link}
                        href="/"
                        variant="contained"
                        size="large"
                        disableElevation
                        startIcon={<HomeIcon />}
                        sx={{
                            py: 1.5,
                            px: 4,
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 'bold'
                        }}
                    >
                        Back to Dashboard
                    </Button>
                </Paper>
            </Container>
        </Box>
    );
}