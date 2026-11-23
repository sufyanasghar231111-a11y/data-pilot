import { supabase } from "@/libs/supabase"

export const createSignUrl = async (pfp: string): Promise<string> => {
    const { data, error } = await supabase.storage
        .from('data-pilot-bucket')
        .createSignedUrl(pfp, 3600)

    if (error) {
        throw new Error(error.message)
    }

    return data.signedUrl
}