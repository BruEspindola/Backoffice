import React, { useState } from 'react';
import { Box, Container, Grid, TextField, Paper, Button } from '@mui/material';
import { styled } from '@mui/material/styles';

import MenuAdmin from '../../../components/menuAdmin';
import Footer from '../../../components/footerAdmin';
import api from '../../../services/api';

// Styled components
const Root = styled('div')({
  display: 'flex',
});

const PaperContainer = styled(Paper)({
  padding: 16,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'auto',
  width: '100%',
});

export default function RegisterUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!name || !email || !password) {
      alert('Por favor, preencha todos os dados!');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/api/user', { name, email, password });
      if (response.status === 200) {
        window.location.href = '/admin/user';
      } else {
        alert('Erro ao cadastrar o usuário!');
      }
    } catch {
      alert('Erro ao cadastrar o usuário!');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Root>
      <MenuAdmin title="Usuários" />
      <Box component="main" sx={{ flexGrow: 1, height: '100vh', overflow: 'auto', p: 3 }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            <Grid item sm={12}>
              <PaperContainer>
                <h2>Cadastro de usuários</h2>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      required
                      label="Nome completo"
                      fullWidth
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      required
                      label="Email"
                      fullWidth
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      type="password"
                      required
                      label="Senha"
                      fullWidth
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleSubmit}
                      sx={{ mt: 2 }}
                      disabled={loading}
                    >
                      {loading ? 'Salvando...' : 'Salvar'}
                    </Button>
                  </Grid>
                </Grid>
              </PaperContainer>
            </Grid>
          </Grid>
          <Box pt={4}>
            <Footer />
          </Box>
        </Container>
      </Box>
    </Root>
  );
}