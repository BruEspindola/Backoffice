import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainTemplate from '../../../components/MainTemplate';
import api from '../../../services/api';

const harmonizations = [
  'Carne Vermelha', 'Carne Curada', 'Carne Branca', 'Crustaceos', 'Frutos do Mar',
  'Peixes', 'Moluscos', 'Queijos Duros', 'Queijos Moles', 
  'Queijos frescos, salgados e ácidos', 'Queijos Delicados', 'Queijos Fortes e firmes',
  'Queijos Pungentos', 'Verduras', 'Folhas e vegetais verdes', 'Raízes e vegetais rasteiros',
  'Aliáceos', 'Salanáceas', 'Feijão', 'Cogumelos', 'Especiarias', 'Ervas frescas',
  'Especiarias de forno', 'Especiarias Exóticas', 'Pimentas Vermelhas', 'Ervas Resinosas',
  'Castanhas', 'Sobremesa'
];

interface ProductData {
  nameWine: string;
  harvest: string;
  type: string;
  grape: string;
  country: string;
  region: string;
  winery: string;
  minPrice: string;
  maxPrice: string;
  describe: string;
  tagsHarm: string[];
}

export default function RegisterProduct() {
  const navigate = useNavigate();
  const [productData, setProductData] = useState<ProductData>({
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

  const handleChange = (field: keyof ProductData, value: string) => {
    setProductData(prev => ({ ...prev, [field]: value }));
  };

  const handleChecked = (value: string) => {
    setProductData(prev => ({
      ...prev,
      tagsHarm: prev.tagsHarm.includes(value)
        ? prev.tagsHarm.filter(tag => tag !== value)
        : [...prev.tagsHarm, value],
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
      if (response.status === 200) navigate('/admin/products');
      else alert('Erro ao cadastrar o produto!');
    } catch {
      alert('Erro ao cadastrar o produto!');
    }
  };

  return (
    <MainTemplate title="Cadastro de Produto">
      <div className="flex mb-6 ">
        <h2 className="text-3xl font-semibold">Cadastro de Produto</h2>
      </div>
      <div className="bg-white shadow rounded p-6 space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <input
            type="text"
            placeholder="Nome do Vinho"
            value={productData.nameWine}
            onChange={e => handleChange('nameWine', e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
          <input
            type="number"
            placeholder="Safra"
            value={productData.harvest}
            onChange={e => handleChange('harvest', e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
          <select
            value={productData.type}
            onChange={e => handleChange('type', e.target.value)}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Tipo</option>
            {[
              'Espumante','Vinho Branco Leve','Vinho Branco Encorpado','Vinho Branco Aromatico',
              'Vinho Rosé','Vinho Tinto Leve','Vinho Tinto de Médio Corpo','Vinho Tinto Encorpado','Vinho de Sobremesa'
            ].map(item => <option key={item} value={item}>{item}</option>)}
          </select>

          <input
            type="text"
            placeholder="Uva"
            value={productData.grape}
            onChange={e => handleChange('grape', e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
          <input
            type="text"
            placeholder="País"
            value={productData.country}
            onChange={e => handleChange('country', e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
          <input
            type="text"
            placeholder="Região"
            value={productData.region}
            onChange={e => handleChange('region', e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
          <input
            type="text"
            placeholder="Vinícola"
            value={productData.winery}
            onChange={e => handleChange('winery', e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
          <input
            type="number"
            placeholder="Preço Mínimo"
            value={productData.minPrice}
            onChange={e => handleChange('minPrice', e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
          <input
            type="number"
            placeholder="Preço Máximo"
            value={productData.maxPrice}
            onChange={e => handleChange('maxPrice', e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
        </div>

        <textarea
          placeholder="Descrição"
          value={productData.describe}
          onChange={e => handleChange('describe', e.target.value)}
          className="border rounded px-3 py-2 w-full"
        />

        <div>
          <h3 className="font-semibold mb-2 text-xl text-bittersweet-700">Harmonização</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {harmonizations.map(item => (
              <label key={item} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={productData.tagsHarm.includes(item)}
                  onChange={() => handleChecked(item)}
                  className="w-4 h-4 text-red-600 border-gray-300 rounded"
                />
                <span className="text-sm">{item}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="bg-lavander-600 text-white px-4 py-2 rounded hover:bg-lavander-700"
        >
          Salvar
        </button>
      </div>
    </MainTemplate>
  );
}