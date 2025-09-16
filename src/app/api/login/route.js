import { NextResponse } from 'next/server';
import db from '../../../db';

export async function POST(request) {
  console.log('Valor de PG_USER:', process.env.PG_USER);
  const { usuario, password } = await request.json();

  try {
    const { rows } = await db.query(
      'SELECT * FROM usuarios WHERE usuario = $1 AND password_hash = crypt($2, password_hash)',
      [usuario, password]
    );

    if (rows.length > 0) {
      return NextResponse.json({ success: true, user: rows[0] });
    } else {
      return NextResponse.json({ success: false, message: 'Usuario o contraseña incorrectos' });
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message });
  }
}