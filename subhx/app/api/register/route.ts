import { NextRequest, NextResponse } from "next/server";
import { API_BASE_URL } from "@/config";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (data.status === "SUCCESS") {
      return NextResponse.json({
        status: "SUCCESS",
        message: data.message,
        data: data.data,
      });
    }

    return NextResponse.json(
      { status: "ERROR", message: data.message || "Registration failed" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Register API error:", error);
    return NextResponse.json(
      { status: "ERROR", message: "Internal server error" },
      { status: 500 }
    );
  }
}
