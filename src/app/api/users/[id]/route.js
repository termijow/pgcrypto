import { NextResponse } from 'next/server';
import db from '../../../../db';

export async function GET(request, { params }) {
  const { id } = params;

  try {
    const { rows } = await db.query(
      "SELECT pgp_sym_decrypt(email_cifrado, 'mi-clave-secreta-para-pgp') AS email, pgp_sym_decrypt(celular_cifrado, 'mi-clave-secreta-para-pgp') AS celular FROM usuarios WHERE id = $1",
      [id]
    );

    if (rows.length > 0) {
      return NextResponse.json(rows[0]);
    } else {
      return NextResponse.json({ success: false, message: 'Usuario no encontrado' });
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message });
  }
}