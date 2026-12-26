import { supabase } from "@/libs/supabase"

export async function UploadCsv(
    buffer: Buffer,
    contentType: string,
    userId: string,
    extension: string
) {

    const filePath = `CSV/${userId}/${crypto.randomUUID()}.${extension}`

    const { data, error } = await supabase.storage
        .from('data-pilot-bucket')
        .upload(filePath, buffer, {
            contentType,
            upsert: false
        })

    if (error) {
        throw new Error(`Error:${error.message}`)
    }

    return data.path
}