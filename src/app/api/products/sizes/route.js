import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

const formatDimension = (val) => {
  const num = Number(val);
  if (!Number.isFinite(num)) return '';
  return Number.isInteger(num) ? String(num) : String(Number(num.toFixed(1)));
};

export async function GET() {
  try {
    const grouped = await prisma.product.groupBy({
      by: ['width', 'height'],
      _count: { _all: true },
      where: {
        width: { gt: 0 },
        height: { gt: 0 }
      }
    });

    const normalizedMap = new Map();

    for (const row of grouped) {
      const w = Number(row.width);
      const h = Number(row.height);
      if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0 || w > 500 || h > 500) {
        continue;
      }
      const a = Math.min(w, h);
      const b = Math.max(w, h);
      const key = `${formatDimension(a)}x${formatDimension(b)}`;
      const existing = normalizedMap.get(key);
      if (existing) {
        existing.count += row._count._all;
      } else {
        normalizedMap.set(key, {
          size: key,
          width: a,
          height: b,
          count: row._count._all
        });
      }
    }

    const sizes = Array.from(normalizedMap.values()).sort((a, b) => b.count - a.count);

    return NextResponse.json(
      { success: true, total: sizes.length, sizes },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
        }
      }
    );
  } catch (error) {
    console.error('[Product Sizes API Error]', error);
    return NextResponse.json({ success: false, error: 'Failed to load sizes', sizes: [] }, { status: 500 });
  }
}
