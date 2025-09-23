import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  ButtonGroup,
  Chip,
  Container,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import Swal from 'sweetalert2';

import MenuAdmin from '../../../components/menuAdmin';
import Footer from '../../../components/footerAdmin';
import api from '../../../services/api';

export default function ProductsList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const res = await api.get('/api/product');
      setProducts(res.data);
    }
    loadProducts();
  }, []);

  async function handleDelete(id) {
    const result = await Swal.fire({
      title: 'Deseja excluir produto?',
      icon: 'warning',
      confirmButtonText: 'Sim, excluir',
      confirmButtonColor: '#3085d6',
      showCancelButton: true,
      cancelButtonColor: '#d33',
    });

    if (result.isConfirmed) {
      try {
        await api.delete('/api/product/' + id);
        setProducts((prev) => prev.filter((p) => p._id !== id));
        Swal.fire('Excluído!', 'Produto excluído.', 'success');
      } catch (err) {
        Swal.fire('Erro!', 'Não foi possível excluir o produto.', 'error');
      }
    }
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <MenuAdmin title="Listagem Produtos" />
      <Box component="main" sx={{ flexGrow: 1, p: 3, height: '100vh', overflow: 'auto' }}>
       
        <Paper sx={{ p: 2, width: '100%', overflow: 'auto' }}>
          <h2>Listagem de Produtos</h2>
          <TableContainer>
             <Box sx={{ mb: 2 }}>
          <Button variant="contained" color="secondary" href="/admin/products/register">
            Cadastrar
          </Button>
        </Box>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {['ID', 'Nome', 'País', 'Preço médio', 'Tipo', 'Opções'].map((head) => (
                    <TableCell
                      key={head}
                      sx={{ bgcolor: '#3f51b5', color: 'white', textAlign: 'center' }}
                    >
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((row) => (
                  <TableRow key={row._id}>
                    <TableCell align="center">{row._id}</TableCell>
                    <TableCell align="center">{row.nameWine}</TableCell>
                    <TableCell align="center">{row.country}</TableCell>
                    <TableCell align="center">R${row.priceAvg}</TableCell>
                    <TableCell align="center">
                      <Chip color="primary" label={row.type} />
                    </TableCell>
                    <TableCell align="center">
                      <ButtonGroup>
                        <Button color="primary" href={`/admin/products/edit/${row._id}`}>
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
        </Paper>
        <Box pt={4}>
          <Footer />
        </Box>
      </Box>
    </Box>
  );
}