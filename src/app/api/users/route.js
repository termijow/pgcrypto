import { NextResponse } from 'next/server';
import db from '../../../db';

export async function GET() {
  try {
    const { rows } = await db.query('SELECT id, numero_documento, nombre_completo, usuario FROM usuarios');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message });
  }
}