'use client';

import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch('/api/users');
      const data = await res.json();
      setUsers(data);
    };
    fetchUsers();
  }, []);

  const handleReveal = async (id) => {
    const res = await fetch(`/api/users/${id}`);
    const data = await res.json();
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, email: data.email, celular: data.celular } : user
      )
    );
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Panel de Visualización de Datos</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Número de Documento</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Nombre Completo</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Email</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Celular</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.numero_documento}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.nombre_completo}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.email || '[Dato Cifrado]'}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.celular || '[Dato Cifrado]'}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                <button onClick={() => handleReveal(user.id)}>Revelar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}