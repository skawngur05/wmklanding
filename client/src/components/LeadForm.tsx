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
    <div className="bg-white rounded-2xl shadow-xl border border-border/50 p-6 md:p-8 relative overflow-hidden">
      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary to-[#ff8c42]" />
      
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-secondary mb-2">Get Your Free Quote</h3>
        <p className="text-muted-foreground text-sm">
          Fill out the form below and we'll get back to you within 24 hours.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-secondary font-semibold">Full Name *</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="John Doe" 
                    className="bg-muted/50 border-muted-foreground/20 focus-visible:ring-primary h-12" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-secondary font-semibold">Email *</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="john@example.com" 
                      type="email"
                      className="bg-muted/50 border-muted-foreground/20 focus-visible:ring-primary h-12" 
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
                  <FormLabel className="text-secondary font-semibold">Phone *</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="(555) 123-4567" 
                      type="tel"
                      className="bg-muted/50 border-muted-foreground/20 focus-visible:ring-primary h-12" 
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
                <FormLabel className="text-secondary font-semibold">ZIP Code</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="12345" 
                    className="bg-muted/50 border-muted-foreground/20 focus-visible:ring-primary h-12" 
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
                <FormLabel className="text-secondary font-semibold">Project Details</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Tell us about your kitchen..." 
                    className="bg-muted/50 border-muted-foreground/20 focus-visible:ring-primary min-h-[100px] resize-y" 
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
            className="w-full h-14 text-lg font-bold hover-elevate active-elevate-2 bg-gradient-to-r from-primary to-[#e64a00] hover:from-[#e64a00] hover:to-[#cc4200] shadow-lg shadow-primary/25 group mt-4"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Submitting Request...
              </>
            ) : (
              <>
                Request My Free Quote
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </Button>
          <p className="text-center text-xs text-muted-foreground mt-4">
            No obligation, 100% free estimate. Your information is secure.
          </p>
        </form>
      </Form>
    </div>
  );
}
