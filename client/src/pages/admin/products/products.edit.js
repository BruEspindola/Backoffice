import React, { useEffect, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  CircularProgress,
  Typography
} from '@mui/material';
import { red } from '@mui/material/colors';
import Swal from 'sweetalert2';

import MenuAdmin from '../../../components/menuAdmin';
import Footer from '../../../components/footerAdmin';
import api from '../../../services/api';

export default function EditProduct() {
  const { idProduct } = useParams();
  const history = useHistory(); // React Router v5

  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState({
    nameWine: '',
    harvest: '',
    type: '',
    grape: '',
    country: '',
    region: '',
    winery: '',
    minPrice: '',
    maxPrice: '',
    describe: '',
    tagsHarm: [],
  });

  const harmonizations = [
    'Carne Vermelha', 'Carne Curada', 'Carne Branca', 'Crustaceos',
    'Frutos do Mar', 'Peixes', 'Moluscos', 'Queijos Duros', 'Queijos Moles',
    'Queijos frescos, salgados e ácidos', 'Queijos Delicados', 'Queijos Fortes e firmes',
    'Queijos Pungentos', 'Verduras', 'Folhas e vegetais verdes', 'Raízes e vegetais rasteiros',
    'Aliáceos', 'Salanáceas', 'Feijão', 'Cogumelos', 'Especiarias', 'Ervas frescas',
    'Especiarias de forno', 'Especiarias Exóticas', 'Pimentas Vermelhas', 'Ervas Resinosas',
    'Castanhas', 'Sobremesa'
  ];

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await api.get(`/api/product.details/${idProduct}`);
        if (res.status === 200) {
          setProductData(res.data);
        }
      } catch (err) {
        Swal.fire('Erro', 'Não foi possível carregar o produto', 'error');
      }
    }
    fetchProduct();
  }, [idProduct]);

  const handleChange = (field, value) => {
    setProductData(prev => ({ ...prev, [field]: value }));
  };

  const handleChecked = (value) => {
    setProductData(prev => ({
      ...prev,
      tagsHarm: prev.tagsHarm.includes(value)
        ? prev.tagsHarm.filter(tag => tag !== value)
        : [...prev.tagsHarm, value]
    }));
  };

  const handleSubmit = async () => {
    const { nameWine, harvest, type, grape, country, region, winery, minPrice, maxPrice } = productData;

    if (!nameWine || !harvest || !type || !grape || !country || !region || !winery || !minPrice || !maxPrice) {
      Swal.fire('Atenção', 'Preencha todos os campos obrigatórios', 'warning');
      return;
    }

    const priceAvg = ((parseFloat(minPrice) + parseFloat(maxPrice)) / 2).toFixed(2);

    setLoading(true);

    try {
      const res = await api.put('/api/product', { ...productData, priceAvg, _id: idProduct });
      if (res.status === 200) {
        Swal.fire('Sucesso', 'Produto atualizado com sucesso', 'success');
        history.push('/admin/products');
      }
    } catch (err) {
      Swal.fire('Erro', 'Não foi possível atualizar o produto', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box display="flex">
      <MenuAdmin title="Editar Produto" />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Box sx={{ mb: 3 }} />
        <Container maxWidth="lg">
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Atualização de Produto
            </Typography>
            <Grid container spacing={2}>
              {/* Nome Vinho */}
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Nome Vinho"
                  fullWidth
                  required
                  value={productData.nameWine}
                  onChange={e => handleChange('nameWine', e.target.value)}
                />
              </Grid>
              {/* Safra */}
              <Grid item xs={12} sm={3}>
                <TextField
                  label="Safra"
                  type="number"
                  fullWidth
                  required
                  value={productData.harvest}
                  onChange={e => handleChange('harvest', e.target.value)}
                />
              </Grid>
              {/* Tipo */}
              <Grid item xs={12} sm={3}>
                <FormControl fullWidth required>
                  <InputLabel>Tipo</InputLabel>
                  <Select
                    value={productData.type}
                    onChange={e => handleChange('type', e.target.value)}
                  >
                    <MenuItem value="Espumante">Espumante</MenuItem>
                    <MenuItem value="Vinho Branco Leve">Vinho Branco Leve</MenuItem>
                    <MenuItem value="Vinho Branco Encorpado">Vinho Branco Encorpado</MenuItem>
                    <MenuItem value="Vinho Branco Aromatico">Vinho Branco Aromatico</MenuItem>
                    <MenuItem value="Vinho Rosé">Vinho Rosé</MenuItem>
                    <MenuItem value="Vinho Tinto Leve">Vinho Tinto Leve</MenuItem>
                    <MenuItem value="Vinho Tinto de Médio Corpo">Vinho Tinto de Médio Corpo</MenuItem>
                    <MenuItem value="Vinho Tinto Encorpado">Vinho Tinto Encorpado</MenuItem>
                    <MenuItem value="Vinho de Sobremesa">Vinho de Sobremesa</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              {/* Outros campos */}
              <Grid item xs={12} sm={3}>
                <TextField label="Uva" fullWidth required value={productData.grape} onChange={e => handleChange('grape', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField label="País" fullWidth required value={productData.country} onChange={e => handleChange('country', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField label="Região" fullWidth required value={productData.region} onChange={e => handleChange('region', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField label="Vinícola" fullWidth required value={productData.winery} onChange={e => handleChange('winery', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField label="Preço Minimo" type="number" fullWidth required value={productData.minPrice} onChange={e => handleChange('minPrice', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField label="Preço Máximo" type="number" fullWidth required value={productData.maxPrice} onChange={e => handleChange('maxPrice', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField label="Descrição" fullWidth value={productData.describe} onChange={e => handleChange('describe', e.target.value)} />
              </Grid>

              {/* Harmonização */}
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>Harmonização</Typography>
                <Grid container spacing={1}>
                  {harmonizations.map(item => (
                    <Grid item xs={6} sm={4} md={3} key={item}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={productData.tagsHarm.includes(item)}
                            onChange={() => handleChecked(item)}
                            sx={{ color: red[500], '&.Mui-checked': { color: red[700] } }}
                          />
                        }
                        label={item}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Grid>

              {/* Botão Salvar */}
              <Grid item xs={12}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSubmit}
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} /> : null}
                >
                  {loading ? 'Salvando...' : 'Salvar'}
                </Button>
              </Grid>
            </Grid>
          </Paper>
          <Box mt={4}><Footer /></Box>
        </Container>
      </Box>
    </Box>
  );
}