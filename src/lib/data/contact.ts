"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { CONTACT_REASONS } from "@/lib/contact-reasons";

type ContactInput = {
  full_name: string;
  organisation: string;
  email: string;
  phone: string;
  reason: string;
  message: string;
  website: string;
};

export async function submitContactMessage(
  input: ContactInput
): Promise<{ success: boolean; message?: string }> {
  // Hidden spam-trap field: real visitors never fill it in.
  if (input.website) {
    return { success: true };
  }

  const full_name = input.full_name.trim();
  const organisation = input.organisation.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();

  if (!full_name || full_name.length > 120) return { success: false, message: "Please enter a valid name." };
  if (organisation.length > 160) return { success: false, message: "Organisation name is too long." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return { success: false, message: "Please enter a valid email address." };
  }
  if (phone && !/^[0-9+()\-\s]{7,30}$/.test(phone)) {
    return { success: false, message: "Please enter a valid phone number." };
  }
  if (!CONTACT_REASONS.includes(input.reason)) {
    return { success: false, message: "Please choose a reason for contact." };
  }
  if (!message || message.length > 2000) {
    return { success: false, message: "Please enter a message of up to 2000 characters." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert({
    full_name,
    organisation: organisation || null,
    email,
    phone: phone || null,
    reason: input.reason,
    message,
    status: "new",
  });

  if (error) {
    console.error("submitContactMessage:", error.message);
    return { success: false, message: "We could not send your message. Please try again." };
  }

  revalidatePath("/admin/messages");
  return { success: true };
}