"use server"
import { prisma } from "@/lib/prisma";


export async function testConnection(){
    try{
        const links = await prisma.links.findMany()

        return {
            success: true,
            data: links
        }
    }catch(error){
        console.error(`Database error: `, error)

        return {
            success: false,
            error: "failed to fetch links"
        }
    }
}