import Groq from "groq-sdk";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { stat } from "fs";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
        const { topic, imageUrl } = await req.json();

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a professional blog writer. Return ONLY a JSON object with exactly these keys: 'title', 'content', and 'tags'. Tags should be a single string separated by commas.",
                },
                {
                    role: "user",
                    content: `Write a blog post about: ${topic}`,
                },
            ],
            model: "llama-3.3-70b-versatile",
            response_format: { type: "json_object" },
        });

        const response = JSON.parse(completion.choices[0].message.content || "{}");

        const savedPost = await prisma.post.create({
            data: {
                title: response.title,
                content: response.content,
                tags: response.tags,
                image: imageUrl || null,
                author: {
                    connect: { email: session.user.email as string }
                }
            }
        });

        return NextResponse.json({savedPost}, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Operation Failed" }, { status: 500 });
    }
}

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const posts = await prisma.post.findMany({
            where: {
                author: { email: session.user.email as string }
            },
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(posts);

    } catch (error) {
        return NextResponse.json({ error: "Operation Failed" }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const { id } = await req.json();
        await prisma.post.delete({
            where: { id },
        })
        return NextResponse.json({ message: "Post deleted successfully" });

    } catch (error) {
        return NextResponse.json({ error: "Operation Failed" }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const { id, isPublic } = await req.json();
        const updatedPost = await prisma.post.update({
            where: { id: Number(id) },
            data: { isPublic: isPublic },
        });
        return NextResponse.json(updatedPost);

    } catch (error) {
        return NextResponse.json({ error: "Operation Failed" }, { status: 500 });
    }
}