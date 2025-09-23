import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Box, Container, Grid, Paper, TextField, Button, FormControl, InputLabel, Select, MenuItem, FormControlLabel, Checkbox, Typography } from '@mui/material';
import { red } from '@mui/material/colors';
import { styled } from '@mui/system';

import MenuAdmin from '../../../components/menuAdmin';
import Footer from '../../../components/footerAdmin';
import api from '../../../services/api';

const RedCheckbox = styled(Checkbox)(({ theme }) => ({
  color: red[400],
  '&.Mui-checked': {
    color: red[600],
  },
}));

const harmonizations = [
  'Carne Vermelha', 'Carne Curada', 'Carne Branca', 'Crustaceos', 'Frutos do Mar',
  'Peixes', 'Moluscos', 'Queijos Duros', 'Queijos Moles', 
  'Queijos frescos, salgados e ácidos', 'Queijos Delicados', 'Queijos Fortes e firmes',
  'Queijos Pungentos', 'Verduras', 'Folhas e vegetais verdes', 'Raízes e vegetais rasteiros',
  'Aliáceos', 'Salanáceas', 'Feijão', 'Cogumelos', 'Especiarias', 'Ervas frescas',
  'Especiarias de forno', 'Especiarias Exóticas', 'Pimentas Vermelhas', 'Ervas Resinosas',
  'Castanhas', 'Sobremesa'
];

export default function RegisterUser() {
  const history = useHistory();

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
      alert('Por favor, preencha todos os campos obrigatórios!');
      return;
    }

    const priceAvg = ((parseFloat(minPrice) + parseFloat(maxPrice)) / 2).toFixed(2);

    try {
      const response = await api.post('/api/product', { ...productData, priceAvg });
      if (response.status === 200) history.push('/admin');
      else alert('Erro ao cadastrar o produto!');
    } catch {
      alert('Erro ao cadastrar o produto!');
    }
  };

  return (
    <Box display="flex">
      <MenuAdmin title="Produtos" />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Container maxWidth="lg">
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>Cadastro de Produtos</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField label="Nome Vinho" fullWidth required value={productData.nameWine} onChange={e => handleChange('nameWine', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField label="Safra" type="number" fullWidth required value={productData.harvest} onChange={e => handleChange('harvest', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={3}>
                <FormControl fullWidth required>
                  <InputLabel>Tipo</InputLabel>
                  <Select value={productData.type} onChange={e => handleChange('type', e.target.value)}>
                    {['Espumante','Vinho Branco Leve','Vinho Branco Encorpado','Vinho Branco Aromatico','Vinho Rosé','Vinho Tinto Leve','Vinho Tinto de Médio Corpo','Vinho Tinto Encorpado','Vinho de Sobremesa'].map(item => (
                      <MenuItem key={item} value={item}>{item}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              {['grape','country','region','winery'].map((field, idx) => (
                <Grid item xs={12} sm={3} key={field}>
                  <TextField
                    label={field === 'grape' ? 'Uva' : field === 'country' ? 'País' : field === 'region' ? 'Região' : 'Vinícola'}
                    fullWidth required
                    value={productData[field]}
                    onChange={e => handleChange(field, e.target.value)}
                  />
                </Grid>
              ))}
              <Grid item xs={12} sm={3}>
                <TextField label="Preço Mínimo" type="number" fullWidth required value={productData.minPrice} onChange={e => handleChange('minPrice', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField label="Preço Máximo" type="number" fullWidth required value={productData.maxPrice} onChange={e => handleChange('maxPrice', e.target.value)} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField label="Descrição" fullWidth value={productData.describe} onChange={e => handleChange('describe', e.target.value)} />
              </Grid>
            </Grid>

            <Box mt={3}>
              <Typography variant="h6">Harmonização</Typography>
              <Grid container spacing={1}>
                {harmonizations.map(item => (
                  <Grid item xs={6} sm={4} md={3} key={item}>
                    <FormControlLabel
                      control={
                        <RedCheckbox
                          checked={productData.tagsHarm.includes(item)}
                          onChange={() => handleChecked(item)}
                          value={item}
                        />
                      }
                      label={item}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Box mt={3}>
              <Button variant="contained" color="primary" onClick={handleSubmit}>Salvar</Button>
            </Box>
          </Paper>

          <Box mt={4}>
            <Footer />
          </Box>
        </Container>
      </Box>
    </Box>
  );
}