import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const posts = await prisma.post.findMany({
            where: { isPublic: true },
            include: {
                author: {
                    select: {
                        name: true,}}},
            orderBy: { createdAt: "desc" },
        })
        return NextResponse.json(posts);
    } catch (error) {
        return NextResponse.json({ error: "Operation Failed" }, { status: 500 });
    }
}