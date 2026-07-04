import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import emailjs from "@emailjs/browser";

type Props = {
  trigger: React.ReactNode;
  bookingType: "pooja" | "vehicle" | "hotel";
  itemName: string;
  showGuests?: boolean;
};

export const BookingDialog = ({
  trigger,
  bookingType,
  itemName,
  showGuests,
}: Props) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    email: "",
    preferred_date: "",
    guests: "",
    notes: "",
  });

  const onChange =
    (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.customer_name || !form.phone) {
      toast.error("Please enter your name and phone number");
      return;
    }

    setLoading(true);

    // 1. Save to Supabase
    const { error } = await supabase.from("bookings").insert({
      booking_type: bookingType,
      item_name: itemName,
      customer_name: form.customer_name,
      phone: form.phone,
      email: form.email || null,
      preferred_date: form.preferred_date || null,
      guests: form.guests ? parseInt(form.guests) : null,
      notes: form.notes || null,
    });

    if (error) {
      toast.error("Could not submit. Please try again.");
      setLoading(false);
      return;
    }

    // 2. Send Email via EmailJS — only filled fields
    try {
      // Sirf filled fields ki lines banao
      const lines: string[] = [];
      lines.push(`Booking Type : ${bookingType.toUpperCase()}`);
      lines.push(`Item         : ${itemName}`);
      if (form.preferred_date) lines.push(`Date         : ${form.preferred_date}`);
      if (form.guests)         lines.push(`Guests       : ${form.guests}`);
      if (form.notes)          lines.push(`Notes        : ${form.notes}`);

      await emailjs.send(
        "service_kdpcqq9",
        "template_u90rbmi",
        {
          name:    form.customer_name,
          phone:   form.phone,
          email:   form.email || "—",
          message: lines.join("\n"),
        },
        "ZO-YACNkHwsJjTfGQ"
      );
    } catch (emailErr) {
      console.error("EmailJS error:", emailErr);
    }

    setLoading(false);
    toast.success("Booking received! We'll call you shortly. Jai Shri Mahakal!");
    setOpen(false);
    setForm({
      customer_name: "",
      phone: "",
      email: "",
      preferred_date: "",
      guests: "",
      notes: "",
    });
  };

  // Booking type ke hisaab se label
  const typeLabel =
    bookingType === "pooja"
      ? "🙏 Pooja"
      : bookingType === "hotel"
      ? "🏨 Hotel"
      : "🚗 Vehicle";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="bg-cream border-2 border-maroon max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-maroon uppercase">
            Book — {itemName}
          </DialogTitle>
          <p className="text-sm text-maroon/70">
            {typeLabel} booking — Fill details and our team will reach out
            within hours.
          </p>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
              Full Name *
            </Label>
            <Input
              value={form.customer_name}
              onChange={onChange("customer_name")}
              required
              placeholder="e.g. Ramesh Sharma"
              className="border-maroon/30 bg-white"
            />
          </div>

          {/* Phone + Email */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
                Phone *
              </Label>
              <Input
                value={form.phone}
                onChange={onChange("phone")}
                required
                type="tel"
                placeholder="+91 98765 43210"
                className="border-maroon/30 bg-white"
              />
            </div>
            <div>
              <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
                Email
              </Label>
              <Input
                value={form.email}
                onChange={onChange("email")}
                type="email"
                placeholder="Optional"
                className="border-maroon/30 bg-white"
              />
            </div>
          </div>

          {/* Date + Guests */}
          <div
            className={`grid ${
              showGuests ? "grid-cols-2" : "grid-cols-1"
            } gap-3`}
          >
            <div>
              <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
                Preferred Date
              </Label>
              <Input
                value={form.preferred_date}
                onChange={onChange("preferred_date")}
                type="date"
                className="border-maroon/30 bg-white"
              />
            </div>
            {showGuests && (
              <div>
                <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
                  Guests
                </Label>
                <Input
                  value={form.guests}
                  onChange={onChange("guests")}
                  type="number"
                  min="1"
                  placeholder="e.g. 4"
                  className="border-maroon/30 bg-white"
                />
              </div>
            )}
          </div>

          {/* Notes */}
          <div>
            <Label className="text-maroon font-semibold text-xs uppercase tracking-wider">
              Notes / Special Requirements
            </Label>
            <Textarea
              value={form.notes}
              onChange={onChange("notes")}
              rows={3}
              placeholder="Any special requirements, pooja details, vehicle type preference…"
              className="border-maroon/30 bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-saffron w-full disabled:opacity-60"
          >
            {loading ? "Submitting…" : "Confirm Booking Request"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};