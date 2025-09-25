import React, { useState } from 'react';
import type { ChangeEvent } from 'react';
import Swal from 'sweetalert2';
import api from '../../../services/api';
import { login, setIdUser, setNameUser } from '../../../services/auth';
import { FiEye } from 'react-icons/fi';
import { FiEyeOff } from 'react-icons/fi';
import { PiWineLight } from 'react-icons/pi';

interface LoginResponse {
  status: number;
  auth?: boolean;
  token?: string;
  idUser?: string;
  userName?: string;
}

const SignInSide: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);
  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value);
  const toggleShowPassword = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, status } = await api.post<LoginResponse>('/api/user/login', {
        email,
        password,
      });

      if (status === 200) {
        if (data.status === 1 && data.token) {
          login(data.token);
          setIdUser(data.idUser!);
          setNameUser(data.userName!);
          window.location.href = '/admin';
        } else {
          Swal.fire('Opss!', 'E-mail ou senha estão incorretos.', 'warning');
        }
      } else {
        Swal.fire('Erro!', 'Erro no servidor.', 'error');
      }
    } catch (err) {
      Swal.fire('Erro!', 'Não foi possível conectar ao servidor.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap min-h-screen w-full content-center justify-center bg-neutral-100">
      <div className="w-full max-w-sm">
          <div className="flex flex-row gap-6">
            <div className="mb-4 bg-lavander-900 rounded-lg w-14 h-14 flex items-center justify-center">
              <PiWineLight className="text-3xl text-neutral-100" />
            </div>
            <h2 className="text-2xl font-bold mb-6 text-lavander-600">EnoPair Dash</h2>
          </div>
          <form>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={handleEmailChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-burgundy-500"
                placeholder="Digite seu e-mail"
              />
            </div>
            <div className="mb-6 relative">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                Senha
              </label>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={handlePasswordChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-burgundy-500"
                placeholder="Digite sua senha"
              />
              <button
                onClick={toggleShowPassword}
                className="absolute right-4 top-9 text-gray-600 focus:outline-none"
              >
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </button>
            </div>
            <div className="flex items-center justify-between">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className={`bg-lavander-700 hover:bg-lavander-900 text-neutral-100 font-bold py-2 px-4 w-full rounded focus:outline-none focus:shadow-outline ${
                  loading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {loading ? 'Entrando...' : 'Entrar'}
              </button>
            </div>
          </form>
        </div>
      </div>

  );
};

export default SignInSide;
