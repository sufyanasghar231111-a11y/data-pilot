import { supabase } from "@/libs/supabase";


export async function ProfileUpload(buffer: Buffer, contentType: string, userId: string, extension: string) {

    const filePath = `Profile/${userId}/${crypto.randomUUID()}.${extension}`;

    const { data, error } = await supabase.storage
        .from('data-pilot-bucket')
        .upload(filePath, buffer, {
            contentType,
            upsert: false
        })

        if(error){
            throw new Error(`Profile:${error.message}`)
        }

        return data.path

}
