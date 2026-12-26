import { forget, redisStore, report } from "@/lib/sanayuruyorum-live";

export const dynamic = "force-dynamic";

export function POST(request: Request) {
  return report(request, redisStore());
}

export function DELETE(request: Request) {
  return forget(request, redisStore());
}
