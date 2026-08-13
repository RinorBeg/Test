import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
export async function GET(){return NextResponse.json(await prisma.meal.findMany({orderBy:{date:"asc"}}))}
export async function POST(req:Request){const body=await req.json();const meal=await prisma.meal.create({data:{date:new Date(body.date),title:body.title,description:body.description}});return NextResponse.json(meal,{status:201})}
