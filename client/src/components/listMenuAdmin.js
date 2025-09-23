import React from 'react';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PeopleIcon from '@mui/icons-material/People';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import Swal from 'sweetalert2';
import api from '../services/api';
import { getToken, logout } from '../services/auth';

export const mainListItems = (
  <div>
    <ListItem button component="a" href="/admin">
      <ListItemIcon>
        <DashboardIcon />
      </ListItemIcon>
      <ListItemText primary="Dashboard" />
    </ListItem>
    <ListItem button component="a" href="/admin/products">
      <ListItemIcon>
        <ShoppingCartIcon />
      </ListItemIcon>
      <ListItemText primary="Produtos" />
    </ListItem>
    <ListItem button component="a" href="/admin/user">
      <ListItemIcon>
        <PeopleIcon />
      </ListItemIcon>
      <ListItemText primary="Usuarios" />
    </ListItem>  
  </div>
);

export const secondaryListItems = (
  <div>
    <ListSubheader inset>Config</ListSubheader>
    <ListItem button onClick={confirmExit}>
      <ListItemIcon>
        <ExitToAppIcon />
      </ListItemIcon>
      <ListItemText primary="Sair" />
    </ListItem>
  </div>
);

async function confirmExit() {
  Swal.fire({
    title: 'Deseja sair do sistema?',
    icon: 'warning',
    confirmButtonText: 'Sim, sair',
    confirmButtonColor: '#3085d6',
    showCancelButton: true,
    cancelButtonColor: '#d33'
  }).then(async (result) => {
    if (result.isConfirmed) {
      const res = await api.get("/api/user/destroytoken", { headers: { token: getToken() } });
      if (res.status === 200) {
        logout();
        window.location.href = '/';
      } else {
        Swal.fire('Ooops!', 'Não foi possível sair', 'error');
      }     
    }
  });
}