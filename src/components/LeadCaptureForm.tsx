"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().min(2, "Company is required"),
  species: z.string().min(2, "Species/Ration detail is required"),
});

export function LeadCaptureForm({ onSuccess }: { onSuccess?: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    // Faux-backend: Simulate a network request
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log("Form submitted:", values);
    toast.success("✅ Request Sent. Our technical team will contact you in 24 hours.", {
      className: "bg-surface-white border-soft-sage/40 text-deep-forest font-label-md",
    });
    reset();
    if (onSuccess) onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-on-surface-variant font-label-md">Full Name</Label>
        <Input 
          id="name" 
          placeholder="Jane Doe" 
          {...register("name")} 
          className="border-outline-variant focus:border-deep-forest focus:ring-deep-forest"
        />
        {errors.name && <p className="text-error text-caption">{errors.name.message}</p>}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="email" className="text-on-surface-variant font-label-md">Work Email</Label>
        <Input 
          id="email" 
          type="email" 
          placeholder="jane@integrator.com" 
          {...register("email")} 
          className="border-outline-variant focus:border-deep-forest focus:ring-deep-forest"
        />
        {errors.email && <p className="text-error text-caption">{errors.email.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="company" className="text-on-surface-variant font-label-md">Company</Label>
        <Input 
          id="company" 
          placeholder="Global Farms Ltd." 
          {...register("company")} 
          className="border-outline-variant focus:border-deep-forest focus:ring-deep-forest"
        />
        {errors.company && <p className="text-error text-caption">{errors.company.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="species" className="text-on-surface-variant font-label-md">Species & Ration Info</Label>
        <Input 
          id="species" 
          placeholder="e.g. Poultry, 7-day broiler, FCR baseline" 
          {...register("species")} 
          className="border-outline-variant focus:border-deep-forest focus:ring-deep-forest"
        />
        {errors.species && <p className="text-error text-caption">{errors.species.message}</p>}
      </div>

      <Button 
        type="submit" 
        disabled={isSubmitting} 
        className="w-full bg-data-amber text-deep-forest font-headline-md font-bold hover:bg-data-amber/90 py-6"
      >
        {isSubmitting ? "Sending..." : "Request Trial Sample"}
      </Button>
    </form>
  );
}
