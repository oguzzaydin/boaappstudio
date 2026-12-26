import { look, redisStore } from "@/lib/sanayuruyorum-live";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  return look((await params).id, redisStore());
}
