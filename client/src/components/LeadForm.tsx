import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertLeadSchema } from "@shared/schema";
import { useCreateLead } from "@/hooks/use-leads";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2 } from "lucide-react";

type FormValues = z.infer<typeof insertLeadSchema>;

export function LeadForm() {
  const { mutate: createLead, isPending } = useCreateLead();

  const form = useForm<FormValues>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      zipCode: "",
      details: "",
    },
  });

  function onSubmit(data: FormValues) {
    createLead(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  }

  return (
    <div className="bg-white p-2 relative overflow-hidden">
      <div className="mb-6">
        <h3 className="text-3xl font-black text-secondary mb-2 uppercase italic text-[#009933]">Get Your Free Quote</h3>
        <p className="text-muted-foreground font-medium">
          Fill out the form below and we'll get back to you within 24 hours.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input 
                    placeholder="Full Name *" 
                    className="border-gray-200 focus-visible:ring-[#009933] h-14 text-lg rounded-xl" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input 
                      placeholder="Email *" 
                      type="email"
                      className="border-gray-200 focus-visible:ring-[#009933] h-14 text-lg rounded-xl" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input 
                      placeholder="Phone *" 
                      type="tel"
                      className="border-gray-200 focus-visible:ring-[#009933] h-14 text-lg rounded-xl" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="zipCode"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input 
                    placeholder="ZIP Code" 
                    className="border-gray-200 focus-visible:ring-[#009933] h-14 text-lg rounded-xl" 
                    {...field} 
                    value={field.value || ""} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="details"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea 
                    placeholder="Tell us about your kitchen..." 
                    className="border-gray-200 focus-visible:ring-[#009933] min-h-[120px] text-lg rounded-xl" 
                    {...field} 
                    value={field.value || ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            size="lg"
            className="w-full h-16 text-xl font-black uppercase tracking-wider bg-[#009933] hover:bg-[#007a28] text-white rounded-full shadow-xl shadow-[#009933]/20"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                Sending...
              </>
            ) : (
              "Send Request"
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
