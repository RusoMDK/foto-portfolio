import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const requiredFields = ["name", "email", "sessionType", "message"] as const;

  const missingFields = requiredFields.filter((field) => {
    const value = body[field];
    return typeof value !== "string" || value.trim().length === 0;
  });

  if (missingFields.length > 0) {
    return NextResponse.json(
      {
        message: `Faltan campos obligatorios: ${missingFields.join(", ")}`,
      },
      { status: 400 },
    );
  }

  console.log("Nuevo lead fotográfico:", body);

  return NextResponse.json({
    message: "Formulario recibido correctamente.",
  });
}
