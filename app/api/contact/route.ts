// app/api/contato/route.ts
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const data = await request.json()

    console.log('[📩 NOVO CONTATO]', data)

    return NextResponse.json({ success: true, message: 'Mensagem recebida!' })
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Erro no envio' }, { status: 500 })
  }
}
