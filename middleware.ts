import { NextRequest, NextResponse } from "next/server";

function unauthorized(message = "Yönetici kimlik doğrulaması gerekli.") {
  return new NextResponse(message, { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Hal Fiyatları Yönetim"' } });
}

export function middleware(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") return NextResponse.next();
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) return new NextResponse("Yönetici erişimi yapılandırılmadı.", { status: 503 });
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Basic ")) return unauthorized();
  try {
    const [givenUsername, givenPassword] = atob(authorization.slice(6)).split(":");
    return givenUsername === username && givenPassword === password ? NextResponse.next() : unauthorized();
  } catch { return unauthorized(); }
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
