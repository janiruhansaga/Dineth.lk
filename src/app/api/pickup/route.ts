import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Basic validation
    if (!data.contactName || !data.phone || !data.city || !data.address || !data.pickupDate || !data.pickupTime) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const pickupRequest = await prisma.pickupRequest.create({
      data: {
        companyName: data.companyName || null,
        contactName: data.contactName,
        phone: data.phone,
        email: data.email || null,
        city: data.city,
        address: data.address,
        pickupDate: new Date(data.pickupDate),
        pickupTime: data.pickupTime,
        description: data.description || null,
        additionalMessage: data.additionalMessage || null,
        status: "Pending",
      },
    });

    try {
      const nodemailer = await import("nodemailer");
      
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.ethereal.email",
        port: parseInt(process.env.SMTP_PORT || "587"),
        auth: {
          user: process.env.SMTP_USER || "ethereal.user@ethereal.email",
          pass: process.env.SMTP_PASS || "etherealpass",
        },
      });

      const mailOptions = {
        from: '"Corporate E-Waste" <no-reply@ecowaste.lk>',
        to: process.env.ADMIN_EMAIL || "admin@ecowaste.lk",
        subject: `New E-Waste Pickup Request - ${pickupRequest.city}`,
        text: `A new pickup request has been received.\n\nContact Name: ${pickupRequest.contactName}\nPhone: ${pickupRequest.phone}\nCity: ${pickupRequest.city}\nAddress: ${pickupRequest.address}\nDate: ${pickupRequest.pickupDate.toDateString()}\nTime: ${pickupRequest.pickupTime}`,
        html: `<p>A new pickup request has been received.</p>
               <ul>
                 <li><b>Contact Name:</b> ${pickupRequest.contactName}</li>
                 <li><b>Phone:</b> ${pickupRequest.phone}</li>
                 <li><b>City:</b> ${pickupRequest.city}</li>
                 <li><b>Address:</b> ${pickupRequest.address}</li>
                 <li><b>Date:</b> ${pickupRequest.pickupDate.toDateString()}</li>
                 <li><b>Time:</b> ${pickupRequest.pickupTime}</li>
               </ul>`,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log("Email Notification Sent:", info.messageId);
    } catch (emailError) {
      console.error("Failed to send email notification (ignoring):", emailError);
    }

    return NextResponse.json({ success: true, data: pickupRequest }, { status: 201 });
  } catch (error) {
    console.error("Error creating pickup request:", error);
    return NextResponse.json(
      { error: "Failed to create pickup request" },
      { status: 500 }
    );
  }
}
