import {NextResponse} from 'next/server';
import data from '@/mock/market-data.json';

export async function GET() {
    return NextResponse.json(data);
}