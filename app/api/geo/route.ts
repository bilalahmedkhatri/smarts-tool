import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const token = "b06afc778e0bc0";
    // We fetch from ipinfo on the server. 
    // Omitting the IP address tells ipinfo to use the IP of the request origin.
    const res = await fetch(`https://ipinfo.io/json?token=${token}`, {
      next: { revalidate: 3600 } // Cache for 1 hour to stay within rate limits
    });
    
    if (!res.ok) throw new Error('Failed to fetch geo data');
    
    const data = await res.json();
    return NextResponse.json({ city: data.city || null });
  } catch (error) {
    console.error('Geo API Error:', error);
    return NextResponse.json({ city: null }, { status: 500 });
  }
}
