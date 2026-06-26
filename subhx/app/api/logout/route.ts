import { NextRequest, NextResponse } from "next/server";
import { API_BASE_URL } from "@/config";
import { LS_KEY, REFRESH_COOKIE_OPTIONS } from "@/constants";

export async function POST(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get(LS_KEY.refresh_token)?.value;
    const authHeader = request.headers.get("authorization");

    const response = await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authHeader ? { Authorization: authHeader } : {}),
        ...(refreshToken ? { Cookie: `${LS_KEY.refresh_token}=${refreshToken}` } : {}),
      },
    });

    const data = await response.json().catch(() => ({}));

    const nextResponse = NextResponse.json({
      status: "SUCCESS",
      message: data.message || "Logout successful",
    });

    nextResponse.cookies.delete({
      name: LS_KEY.refresh_token,
      path: REFRESH_COOKIE_OPTIONS.path,
    });
    return nextResponse;
  } catch (error) {
    console.error("Logout API error:", error);
    const nextResponse = NextResponse.json({
      status: "SUCCESS",
      message: "Logout successful",
    });
    nextResponse.cookies.delete({
      name: LS_KEY.refresh_token,
      path: REFRESH_COOKIE_OPTIONS.path,
    });
    return nextResponse;
  }
}
