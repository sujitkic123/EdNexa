import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET - Fetch meetings with optional user filter
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status');
        const upcoming = searchParams.get('upcoming');
        const userId = searchParams.get('userId');

        let query = supabase
            .from('meetings')
            .select(`
                *,
                creator:created_by (
                    id,
                    full_name,
                    email
                ),
                user:user_id (
                    id,
                    full_name,
                    email
                )
            `)
            .order('meeting_date', { ascending: true })
            .order('start_time', { ascending: true });

        // Filter by user
        if (userId) {
            query = query.eq('user_id', userId);
        }

        // Filter by status
        if (status) {
            query = query.eq('status', status);
        }

        // Filter for upcoming meetings (today or future)
        if (upcoming === 'true') {
            const today = new Date().toISOString().split('T')[0];
            query = query.gte('meeting_date', today);
        }

        const { data, error } = await query;

        if (error) throw error;

        return NextResponse.json({
            success: true,
            data: data || [],
            count: data?.length || 0
        });
    } catch (error: any) {
        console.error('Error fetching meetings:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}

// POST - Create a new meeting with user_id
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            title,
            description,
            meeting_link,
            meeting_password,
            meeting_date,
            start_time,
            end_time,
            user_id,
            created_by,
            status = 'scheduled'
        } = body;

        // Validate required fields
        if (!title || !meeting_link || !meeting_date || !start_time || !end_time) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Validate time format
        if (start_time >= end_time) {
            return NextResponse.json(
                { success: false, error: 'Start time must be before end time' },
                { status: 400 }
            );
        }

        // Validate user_id exists if provided
        if (user_id) {
            const { data: userExists } = await supabase
                .from('users')
                .select('id')
                .eq('id', user_id)
                .single();

            if (!userExists) {
                return NextResponse.json(
                    { success: false, error: 'User not found' },
                    { status: 404 }
                );
            }
        }

        const { data, error } = await supabase
            .from('meetings')
            .insert([
                {
                    title,
                    description: description || null,
                    meeting_link,
                    meeting_password: meeting_password || null,
                    meeting_date,
                    start_time,
                    end_time,
                    user_id: user_id || null,
                    created_by: created_by || null,
                    status
                }
            ])
            .select(`
                *,
                creator:created_by (
                    id,
                    full_name,
                    email
                ),
                user:user_id (
                    id,
                    full_name,
                    email
                )
            `)
            .single();

        if (error) {
            console.error('Supabase insert error:', error);
            throw error;
        }

        return NextResponse.json({
            success: true,
            data,
            message: 'Meeting created successfully'
        });
    } catch (error: any) {
        console.error('Error creating meeting:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}