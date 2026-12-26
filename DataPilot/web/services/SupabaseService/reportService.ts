import { supabase } from "@/libs/supabase";

export async function ReportGenerateService(buffer: Buffer, contentType: string, extension: string, businessId: string) {

    const filePath = `${businessId}/${crypto.randomUUID()}.${extension}`
    const { data, error } = await supabase.storage
        .from('data-pilot-reports')
        .upload(filePath, buffer, {
            contentType
        })

    if (error) {
        throw new Error(error.message)
    }

    return data.path
}