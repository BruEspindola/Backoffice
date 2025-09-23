import React, { useState, useEffect } from 'react';
import { Box, Container, Grid, TextField, Paper, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useParams, useHistory } from 'react-router-dom';
import Swal from 'sweetalert2';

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

export default function EditUser() {
  const history = useHistory();
  const { idUser } = useParams();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!idUser) return;

    async function getUser() {
      try {
        const response = await api.get('/api/user.details/' + idUser);
        setName(response.data.name);
        setEmail(response.data.email);
      } catch {
        Swal.fire('Erro', 'Não foi possível carregar os dados do usuário', 'error');
      }
    }

    getUser();
  }, [idUser]);

  async function handleSubmit() {
    if (!name || !email) {
      Swal.fire('Atenção', 'Preencha todos os campos obrigatórios', 'warning');
      return;
    }

    setLoading(true);

    try {
      const response = await api.put('/api/user', { _id: idUser, name, email, password });
      if (response.status === 200) {
        Swal.fire('Sucesso', 'Usuário atualizado com sucesso', 'success');
        history.push('/admin/user');
      }
    } catch {
      Swal.fire('Erro', 'Não foi possível atualizar o usuário', 'error');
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
                <h2>Atualização de usuário</h2>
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
                      label="Senha"
                      fullWidth
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      helperText="Preencha somente se quiser alterar a senha"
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