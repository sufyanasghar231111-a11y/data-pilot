import { createClient } from "@supabase/supabase-js"

const ProjectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const SecretKey = process.env.NEXT_SECRET_SUPABASE_KEY

if (!ProjectUrl) {
    throw new Error('supabase url is not found')
}

if (!SecretKey) {
    throw new Error('supabase secret key is not found')
}

export const supabase = createClient(
    ProjectUrl,
    SecretKey
)