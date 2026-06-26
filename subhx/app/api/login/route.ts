import { NextRequest, NextResponse } from "next/server";
import { API_BASE_URL } from "@/config";
import { LS_KEY, REFRESH_COOKIE_OPTIONS } from "@/constants";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (data.status === "SUCCESS" && data.data?.refreshToken) {
      const nextResponse = NextResponse.json({
        status: "SUCCESS",
        message: data.message,
        data: {
          user: data.data.user,
          accessToken: data.data.accessToken,
        },
      });

      nextResponse.cookies.set(
        LS_KEY.refresh_token,
        data.data.refreshToken,
        REFRESH_COOKIE_OPTIONS
      );

      return nextResponse;
    }

    return NextResponse.json(
      { status: "ERROR", message: data.message || "Login failed" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Login API error:", error);
    return NextResponse.json(
      { status: "ERROR", message: "Internal server error" },
      { status: 500 }
    );
  }
}
