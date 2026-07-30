import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET - Fetch single meeting
export async function GET(
   request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
    try {
         const { id } = await params;
        const { data, error } = await supabase
            .from('meetings')
            .select(`
                *,
                creator:created_by (
                    id,
                    full_name,
                    email
                )
            `)
            .eq('id', id)
            .single();

        if (error) throw error;

        if (!data) {
            return NextResponse.json(
                { success: false, error: 'Meeting not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, data });
    } catch (error: any) {
        console.error('Error fetching meeting:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}

// PUT - Update meeting
export async function PUT(
     request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
    try {
         const { id } = await params;
        const body = await request.json();
        const {
            title,
            description,
            meeting_link,
            meeting_password,
            meeting_date,
            start_time,
            end_time,
            status
        } = body;

        // Validate time if both are provided
        if (start_time && end_time && start_time >= end_time) {
            return NextResponse.json(
                { success: false, error: 'Start time must be before end time' },
                { status: 400 }
            );
        }

        const updateData: any = {};
        if (title !== undefined) updateData.title = title;
        if (description !== undefined) updateData.description = description;
        if (meeting_link !== undefined) updateData.meeting_link = meeting_link;
        if (meeting_password !== undefined) updateData.meeting_password = meeting_password;
        if (meeting_date !== undefined) updateData.meeting_date = meeting_date;
        if (start_time !== undefined) updateData.start_time = start_time;
        if (end_time !== undefined) updateData.end_time = end_time;
        if (status !== undefined) updateData.status = status;

        const { data, error } = await supabase
            .from('meetings')
            .update(updateData)
            .eq('id', id)
            .select(`
                *,
                creator:created_by (
                    id,
                    full_name,
                    email
                )
            `)
            .single();

        if (error) throw error;

        if (!data) {
            return NextResponse.json(
                { success: false, error: 'Meeting not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data,
            message: 'Meeting updated successfully'
        });
    } catch (error: any) {
        console.error('Error updating meeting:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}

// DELETE - Delete meeting
export async function DELETE(
     request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { error } = await supabase
            .from('meetings')
            .delete()
            .eq('id', id);

        if (error) throw error;

        return NextResponse.json({
            success: true,
            message: 'Meeting deleted successfully'
        });
    } catch (error: any) {
        console.error('Error deleting meeting:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}

