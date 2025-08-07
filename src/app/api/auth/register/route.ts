// app/api/register/route.ts

import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import {prisma } from '../../../../../lib/prisma'


export async function POST(req: Request) {
  const body = await req.json()
  const { email, password } = body

  const existingUser = await prisma.users.findUnique({
    where: { email },
  })

  if (existingUser) {
    return NextResponse.json({ error: 'User already exists' }, { status: 400 })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await prisma.users.create({
    data: {
      email,
      password_hash: hashedPassword,
    },
  })

  return NextResponse.json({ message: 'User created', user })
}
