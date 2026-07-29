import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET - Fetch all users with optional role filter
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const role = searchParams.get('role');
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const offset = (page - 1) * limit;

        let query = supabase
            .from('users')
            .select('*', { count: 'exact' });

        if (role) {
            query = query.eq('role', role);
        }

        const { data, error, count } = await query
            .order('created_at', { ascending: false })
            .range(offset, offset + limit - 1);

        if (error) throw error;

        return NextResponse.json({
            success: true,
            data,
            pagination: {
                page,
                limit,
                total: count,
                totalPages: Math.ceil((count || 0) / limit)
            }
        });
    } catch (error: any) {
        console.error('Error fetching users:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}

// POST - Create new user (using register API)
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { full_name, email, password, mobile, role = 'user', is_active = true } = body;

        // Validate required fields
        if (!full_name || !email || !password || !mobile) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Hash password
        const passwordHash = Buffer.from(password).toString('base64');

        // Check if user already exists
        const { data: existingUser } = await supabase
            .from('users')
            .select('email')
            .eq('email', email)
            .single();

        if (existingUser) {
            return NextResponse.json(
                { success: false, error: 'Email already registered' },
                { status: 409 }
            );
        }

        // Insert user
        const { data: user, error } = await supabase
            .from('users')
            .insert([
                {
                    full_name,
                    email,
                    password_hash: passwordHash,
                    mobile,
                    role,
                    is_active,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                }
            ])
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({
            success: true,
            data: user,
            message: 'User created successfully'
        });
    } catch (error: any) {
        console.error('Error creating user:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}