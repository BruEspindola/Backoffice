import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

import MenuAdmin from '../../../components/menuAdmin';
import Footer from '../../../components/footerAdmin';

export default function Dashboard() {
  return (
    <Box sx={{ display: 'flex' }}>
      <MenuAdmin title="Dashboard" />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          height: '100vh',
          overflow: 'auto',
        }}
      >
        {/* Espaço para AppBar */}
        <Box sx={{ minHeight: '64px' }} />

        <Container maxWidth="lg" sx={{ pt: 4, pb: 4 }}>


          <Box pt={4}>
            <Footer />
          </Box>
        </Container>
      </Box>
    </Box>
  );
}