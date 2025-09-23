import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  ButtonGroup,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import Swal from 'sweetalert2';
import { useHistory } from 'react-router-dom';

import api from '../../../services/api';
import MenuAdmin from '../../../components/menuAdmin';
import Footer from '../../../components/footerAdmin';

const Root = styled('div')({
  display: 'flex',
});

const ColorTableCell = styled(TableCell)({
  color: 'white',
  backgroundColor: '#3f51b5',
  textAlign: 'center',
});

const PaperContainer = styled(Paper)({
  padding: 16,
  display: 'flex',
  overflow: 'auto',
  flexDirection: 'column',
  width: '100%',
});

export default function UserList() {
  const history = useHistory();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function loadUsers() {
      try {
        const res = await api.get('/api/user');
        setUsers(res.data);
      } catch {
        Swal.fire('Erro', 'Não foi possível carregar os usuários', 'error');
      }
    }
    loadUsers();
  }, []);

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Deseja excluir usuário?',
      icon: 'warning',
      confirmButtonText: 'Sim, excluir',
      confirmButtonColor: '#3085d6',
      showCancelButton: true,
      cancelButtonColor: '#d33',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await api.delete('/api/user/' + id);
          setUsers(users.filter((user) => user._id !== id));
          Swal.fire('Excluído!', 'Usuário excluído.', 'success');
        } catch {
          Swal.fire('Erro', 'Não foi possível excluir o usuário.', 'error');
        }
      }
    });
  };

  return (
    <Root>
      <MenuAdmin title="Listagem Usuários" />
      <Box component="main" sx={{ flexGrow: 1, height: '100vh', overflow: 'auto', p: 3 }}>
        <Container maxWidth="lg">
          <Button
            variant="contained"
            color="secondary"
            onClick={() => history.push('/admin/user/register')}
            sx={{ mb: 2 }}
          >
            Cadastrar
          </Button>
          <Grid container spacing={3}>
            <PaperContainer>
              <h2>Listagem de usuários</h2>
              <TableContainer component={Paper}>
                <Table size="small" aria-label="lista de usuários">
                  <TableHead>
                    <TableRow>
                      <ColorTableCell>ID</ColorTableCell>
                      <ColorTableCell>Nome</ColorTableCell>
                      <ColorTableCell>Email</ColorTableCell>
                      <ColorTableCell>Data Cadastro</ColorTableCell>
                      <ColorTableCell align="center">Opções</ColorTableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((row) => (
                      <TableRow key={row._id}>
                        <TableCell>{row._id}</TableCell>
                        <TableCell>{row.name}</TableCell>
                        <TableCell>{row.email}</TableCell>
                        <TableCell>{new Date(row.createdAt).toLocaleString('pt-BR')}</TableCell>
                        <TableCell align="center">
                          <ButtonGroup aria-label="ações">
                            <Button
                              color="primary"
                              onClick={() => history.push(`/admin/user/edit/${row._id}`)}
                            >
                              Editar
                            </Button>
                            <Button color="secondary" onClick={() => handleDelete(row._id)}>
                              Excluir
                            </Button>
                          </ButtonGroup>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </PaperContainer>
          </Grid>
          <Box pt={4}>
            <Footer />
          </Box>
        </Container>
      </Box>
    </Root>
  );
}