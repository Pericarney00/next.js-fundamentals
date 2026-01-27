import { NextRequest, NextResponse } from 'next/server'
import { issues } from '@/db/schema'
import { db } from '@/db'
import { eq } from 'drizzle-orm'

export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const { id } = await params

    const issue = await db.query.issues.findFirst({
      where: eq(issues.id, parseInt(id)),
    })

    if (!issue) {
      return NextResponse.json({ error: 'Issue not found' }, { status: 404 })
    }

    return NextResponse.json({ data: issue })
  } catch (error) {
    console.error('Failed to fetch issue:', error)
    return NextResponse.json(
      { error: 'Failed to fetch issue' },
      { status: 500 },
    )
  }
}
