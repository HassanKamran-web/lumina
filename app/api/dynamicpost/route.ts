import { NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
    try {
        const url = new URL(req.url);
        const id = url.searchParams.get("id");

        const post = await prisma.post.findMany({
            where: { id : Number(id) },
        });
        return NextResponse.json(post);

    } catch (error) {
        return NextResponse.json({ error: "Operation Failed" }, { status: 500 });
    }
}
