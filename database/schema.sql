-- Create all required tables with proper relationships
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- Users table for admin accounts
-- 2. USERS TABLE (Authentication & Authorization)
-- ============================================================
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    mobile TEXT,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('administrator', 'admin', 'user')),
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT valid_mobile CHECK (mobile ~* '^[0-9]{10}$')
);

CREATE TABLE payment_requests (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    user_name TEXT NOT NULL,
    user_email TEXT NOT NULL,
    user_phone TEXT NOT NULL,
    plan_name TEXT NOT NULL,
    amount NUMERIC(10,2) NOT NULL,

    payment_method TEXT,

    transaction_id TEXT,

    screenshot_url TEXT,

    payment_status TEXT DEFAULT 'pending'
    CHECK(payment_status IN
    ('pending','approved','rejected')),

    remarks TEXT,

    approved_by UUID REFERENCES users(id),

    approved_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);

CREATE TABLE user_profiles (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    user_id UUID UNIQUE REFERENCES users(id)
    ON DELETE CASCADE,

    dob DATE,

    gender TEXT,

    qualification TEXT,

    current_class TEXT,

    college_name TEXT,

    career_interest TEXT,

    city TEXT,

    state TEXT,

    country TEXT,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);

CREATE TABLE meetings (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
   user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,

    description TEXT,

    meeting_link TEXT NOT NULL,

    meeting_password TEXT,

    meeting_date DATE,

    start_time TIME,

    end_time TIME,

    created_by UUID REFERENCES users(id),

    status TEXT DEFAULT 'scheduled'
    CHECK(status IN
    ('scheduled','completed','cancelled')),

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);
CREATE TABLE meeting_participants (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    meeting_id UUID REFERENCES meetings(id)
    ON DELETE CASCADE,

    user_id UUID REFERENCES users(id)
    ON DELETE CASCADE,

    attendance_status TEXT DEFAULT 'pending'
    CHECK(attendance_status IN
    ('pending','attended','absent')),

    joined_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    UNIQUE(meeting_id,user_id)

);


-- ============================================================
-- PAYMENT HISTORY TABLE
-- ============================================================

CREATE TABLE payment_history (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    user_id UUID NOT NULL
        REFERENCES users(id)
        ON DELETE CASCADE,

    payment_request_id UUID
        REFERENCES payment_requests(id)
        ON DELETE SET NULL,

    amount NUMERIC(10,2) NOT NULL,

    payment_type TEXT NOT NULL
        CHECK (
            payment_type IN (
                'subscription',
                'registration',
                'renewal',
                'refund',
                'other'
            )
        ),

    payment_method TEXT
        CHECK (
            payment_method IN (
                'upi',
                'bank_transfer',
                'credit_card',
                'debit_card',
                'net_banking',
                'cash',
                'wallet',
                'other'
            )
        ),

    transaction_id TEXT,

    invoice_number TEXT UNIQUE,

    status TEXT NOT NULL DEFAULT 'success'
        CHECK (
            status IN (
                'pending',
                'success',
                'failed',
                'refunded'
            )
        ),

    screenshot_url TEXT,

    remarks TEXT,

    processed_by UUID
        REFERENCES users(id)
        ON DELETE SET NULL,

    paid_at TIMESTAMPTZ DEFAULT NOW(),

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()

);

CREATE INDEX idx_payment_history_user
ON payment_history(user_id);

CREATE INDEX idx_payment_history_status
ON payment_history(status);

CREATE INDEX idx_payment_history_transaction
ON payment_history(transaction_id);

CREATE INDEX idx_payment_history_paid_at
ON payment_history(paid_at DESC);


ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read users"
ON users
FOR SELECT
TO authenticated
USING (true);


ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE meetings DISABLE ROW LEVEL SECURITY;


-- Create contacts table
CREATE TABLE contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX idx_contacts_email ON contacts(email);
CREATE INDEX idx_contacts_status ON contacts(status);
CREATE INDEX idx_contacts_created_at ON contacts(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;