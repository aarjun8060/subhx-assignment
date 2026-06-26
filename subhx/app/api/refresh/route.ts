import { NextRequest, NextResponse } from "next/server";
import { API_BASE_URL } from "@/config";
import { LS_KEY, REFRESH_COOKIE_OPTIONS } from "@/constants";

export async function POST(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get(LS_KEY.refresh_token)?.value;

    const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: refreshToken ? `${LS_KEY.refresh_token}=${refreshToken}` : "",
      },
    });

    const data = await response.json();

    if (data.status === "SUCCESS" && data.data?.accessToken) {
      const nextResponse = NextResponse.json({
        status: "SUCCESS",
        message: data.message,
        data: data.data,
      });

      if (refreshToken) {
        nextResponse.cookies.set(
          LS_KEY.refresh_token,
          refreshToken,
          REFRESH_COOKIE_OPTIONS
        );
      }

      return nextResponse;
    }

    const nextResponse = NextResponse.json(
      { status: "ERROR", message: data.message || "Token refresh failed" },
      { status: 401 }
    );
    nextResponse.cookies.delete({
      name: LS_KEY.refresh_token,
      path: REFRESH_COOKIE_OPTIONS.path,
    });
    return nextResponse;
  } catch (error) {
    console.error("Refresh API error:", error);
    return NextResponse.json(
      { status: "ERROR", message: "Internal server error" },
      { status: 500 }
    );
  }
}
