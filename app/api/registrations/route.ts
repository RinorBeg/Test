import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
export async function POST(req:Request){
  const {userId,mealId}=await req.json();
  const row=await prisma.registration.upsert({
    where:{userId_mealId:{userId,mealId}},
    update:{status:"REGISTERED"},
    create:{userId,mealId,status:"REGISTERED"}
  });
  return NextResponse.json(row);
}
