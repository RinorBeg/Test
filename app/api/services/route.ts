import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
export async function POST(req:Request){
  const {userId,mealId}=await req.json();
  const row=await prisma.mealService.upsert({
    where:{userId_mealId:{userId,mealId}},
    update:{servedAt:new Date()},
    create:{userId,mealId}
  });
  return NextResponse.json(row);
}
