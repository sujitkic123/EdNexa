import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');

        if (!userId) {
            return NextResponse.json(
                { success: false, error: 'User ID is required' },
                { status: 400 }
            );
        }

        const today = new Date().toISOString().split('T')[0];
        const now = new Date().toTimeString().slice(0, 8);

        // Get the next upcoming meeting for this user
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
            .eq('user_id', userId)
            .eq('status', 'scheduled')
            .gte('meeting_date', today)
            .order('meeting_date', { ascending: true })
            .order('start_time', { ascending: true })
            .limit(1);

        const { data, error } = await query;

        if (error) throw error;

        // If no upcoming meetings found
        if (!data || data.length === 0) {
            return NextResponse.json({
                success: true,
                data: null,
                message: 'No upcoming meetings scheduled for this user'
            });
        }

        return NextResponse.json({
            success: true,
            data: data[0]
        });
    } catch (error: any) {
        console.error('Error fetching current meeting:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}