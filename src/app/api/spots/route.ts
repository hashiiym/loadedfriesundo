import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export async function GET() {
  if (!supabase) return NextResponse.json({ error: "Supabase keys not configured" }, { status: 500 });

  try {
    const { data, error } = await supabase.from('places').select('*').order('id', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!supabase) return NextResponse.json({ error: "Supabase keys not configured" }, { status: 500 });

  try {
    const body = await request.json();
    const { name, address, image_url, price, contact, opens_at, closes_at, google_maps_link, description } = body;
    
    // Convert opens_at and closes_at to time string if they exist
    const timeString = opens_at && closes_at ? `${opens_at} - ${closes_at}` : '9:00 AM - 11:00 PM';
    const priceString = price ? `Rs. ${price}` : '$$';

    // We will save new fields if the columns exist, otherwise Supabase might throw an error.
    // Ensure the user ran the ALTER TABLE SQL command provided.
    const newSpot = {
      name,
      address,
      image_url: image_url || 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800',
      rating: 0,
      is_open: true,
      price: priceString,
      contact: contact || null,
      opens_at: opens_at || null,
      closes_at: closes_at || null,
      google_maps_link: google_maps_link || null,
      description: description || null
    };

    const { data, error } = await supabase.from('places').insert([newSpot]).select();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data[0], { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
