import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import api from '../../../services/api';
import MainTemplate from '../../../components/MainTemplate';
import { TbSearch } from 'react-icons/tb';

interface Product {
  _id: string;
  nameWine: string;
  country: string;
  priceAvg: number;
  type: string;
}

const tr = [
  { name: 'Nome', key: 'nameWine' },
  { name: 'País', key: 'country' },
  { name: 'Preço Médio', key: 'priceAvg' },
  { name: 'Tipo', key: 'type' },
  { name: 'Ações', key: 'actions' },
];

export default function ProductsList() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function loadProducts() {
      const res = await api.get('/api/product');
      setProducts(res.data);
    }
    loadProducts();
  }, []);

  async function handleDelete(id: string) {
    const result = await Swal.fire({
      title: 'Deseja excluir produto?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim, excluir',
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/api/product/${id}`);
        setProducts((prev) => prev.filter((p) => p._id !== id));
        Swal.fire('Excluído!', 'Produto excluído.', 'success');
      } catch (err) {
        Swal.fire('Erro!', 'Não foi possível excluir o produto.', 'error');
      }
    }
  }

  return (
    <MainTemplate title="EnoPair">
      <div className="flex mb-6 ">
        <h2 className="text-3xl font-semibold">Produtos</h2>
      </div>

      <div className="max-w-7xl w-full bg-neutral-100 rounded-xl border-2 border-gray-200  p-4">
        <div className="flex mb-4">
          <div className="relative w-64">
            <input
              type="text"
              className="w-full py-2 px-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-aqua-700 focus:border-transparent"
            />
            <TbSearch
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
          </div>
          <button
            className="ml-auto bg-lavander-500 text-neutral-100 px-4 py-2 rounded-full hover:bg-lavander-800 transition"
            onClick={() => (window.location.href = '/admin/products/register')}
          >
            Adicionar Produto
          </button>
        </div>

     <div className="overflow-x-auto rounded-xl border border-grass-500">
  <table className="min-w-full border-collapse overflow-hidden rounded-xl">
    <thead className="text-neutral-100 bg-grass-500">
      <tr>
        {tr.map((t) => (
          <th
            key={t.key}
            className="py-3 px-4 text-left text-sm border-b border-grass-500"
          >
            {t.name}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {products.map((product) => (
        <tr key={product._id} className="hover:bg-gray-50 transition">
          {tr.map((t) =>
            t.key !== 'actions' ? (
              <td
                key={t.key}
                className="py-2 px-4 border-b border-grass-200 text-sm"
              >
                {t.key === 'priceAvg'
                  ? product[t.key].toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })
                  : product[t.key as keyof Product]}
              </td>
            ) : null
          )}
          <td className="py-2 px-4 border-b border-grass-200">
            <button
              className="text-neutral-100 bg-aqua-500 rounded-full px-3 py-1 mr-2 hover:bg-aqua-700"
              onClick={() =>
                (window.location.href = `/admin/products/${product._id}`)
              }
            >
              Editar
            </button>
            <button
              className="text-neutral-100 bg-bittersweet-500 rounded-full px-3 py-1 hover:bg-bittersweet-700"
              onClick={() => handleDelete(product._id)}
            >
              Excluir
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
      </div>
    </MainTemplate>
  );
}
