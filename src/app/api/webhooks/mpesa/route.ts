import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// URL Mock: POST http://localhost:3000/api/webhooks/mpesa
// Webhook endpoint to receive asynchronous C2B / B2C payment callbacks from Vodacom M-Pesa.
export async function POST(req: Request) {
  try {
    const payload = await req.json();

    console.log('[M-Pesa Webhook] Payload received:', JSON.stringify(payload, null, 2));

    // Exemplo simplificado de payload do M-Pesa
    // {
    //    "TransactionID": "MPESA12345",
    //    "ConversationID": "...",
    //    "ResultCode": "0", // 0 means Success
    //    "ResultDesc": "Success",
    //    "ThirdPartyReference": "ORDER_123" // Identificador inserido na C2B call inicial
    // }

    const { TransactionID, ResultCode, ThirdPartyReference } = payload;

    if (ResultCode === '0' || ResultCode === 0) {
      console.log(`✅ Pagamento M-Pesa confirmado. Order ID: ${ThirdPartyReference}`);
      
      // Quando for real, aqui atualizamos a base de dados via Supabase Admin Client
      // const { error } = await supabase
      //  .from('transactions')
      //  .update({ status: 'paid_escrow', mobile_transaction_id: TransactionID })
      //  .eq('order_id', ThirdPartyReference);
      
    } else {
      console.log(`❌ Falha/Rejeito no M-Pesa. Reason: ${payload.ResultDesc}`);
    }

    // A M-Pesa exige 200 OK imediato
    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error) {
    console.error('[M-Pesa Webhook] Parsing error:', error);
    return NextResponse.json({ error: 'Invalid Payload' }, { status: 400 });
  }
}
