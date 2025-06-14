import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { insertSubscriberSchema } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const formSchema = insertSubscriberSchema.extend({
  agree: z.boolean().refine(val => val === true, "You must agree to receive updates")
});

type FormData = z.infer<typeof formSchema>;

export default function NewsletterSignup() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      agree: false
    }
  });

  const { data: subscriberCount } = useQuery({
    queryKey: ["/api/subscribers/count"],
  });

  const subscribeMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const { agree, ...subscriberData } = data;
      const response = await apiRequest("POST", "/api/subscribe", subscriberData);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Welcome to the Royal Circle!",
        description: data.message,
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/subscribers/count"] });
    },
    onError: (error: any) => {
      toast({
        title: "Subscription Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    subscribeMutation.mutate(data);
  };

  return (
    <section className="py-20 bg-luxury-gradient relative" ref={ref}>
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20" 
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
          }}
        />
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <Crown className="text-royal-gold text-6xl mb-6 mx-auto" />
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            Join the <span className="text-royal-gold">Royal</span> Circle
          </h2>
          <p className="font-inter text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Become a loyal subscriber and gain exclusive access to our royal stories, premium content, and be the first to experience new releases.
          </p>
        </motion.div>
        
        <motion.div 
          className="glass-morphism rounded-2xl p-8 md:p-12 max-w-2xl mx-auto relative z-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-30">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                {...form.register("name")}
                placeholder="Your Royal Name"
                className="w-full px-6 py-4 bg-charcoal/70 border border-royal-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-royal-gold focus:outline-none focus:ring-2 focus:ring-royal-gold/20 transition-all duration-300 font-inter relative z-40"
                style={{ pointerEvents: 'auto' }}
              />
              <input
                {...form.register("email")}
                type="email"
                placeholder="Your Royal Email"
                className="w-full px-6 py-4 bg-charcoal/70 border border-royal-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-royal-gold focus:outline-none focus:ring-2 focus:ring-royal-gold/20 transition-all duration-300 font-inter relative z-40"
                style={{ pointerEvents: 'auto' }}
              />
            </div>
            
            <div className="flex items-center justify-center space-x-3 text-gray-300 relative z-40">
              <input
                {...form.register("agree")}
                type="checkbox"
                id="subscribe"
                className="w-5 h-5 text-royal-gold bg-charcoal border border-royal-gold rounded focus:ring-royal-gold focus:ring-2 cursor-pointer"
                style={{ pointerEvents: 'auto' }}
              />
              <label htmlFor="subscribe" className="font-inter text-sm cursor-pointer">
                I agree to receive exclusive royal content and updates
              </label>
            </div>
            
            {form.formState.errors.agree && (
              <p className="text-red-400 text-sm">{form.formState.errors.agree.message}</p>
            )}
            
            <button
              type="submit"
              disabled={subscribeMutation.isPending}
              className="w-full bg-gold-gradient text-luxury-black px-8 py-4 rounded-lg font-inter font-semibold hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 cursor-pointer relative z-40"
              style={{ pointerEvents: 'auto' }}
            >
              {subscribeMutation.isPending ? "Claiming Your Crown..." : "Claim Your Crown"}
            </button>
          </form>
          
          <motion.div 
            className="mt-8 grid grid-cols-3 gap-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div>
              <div className="text-2xl font-bold text-royal-gold">
                {(subscriberCount as any)?.count || 0}+
              </div>
              <div className="text-gray-300 font-inter text-sm">Royal Subscribers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-royal-gold">24</div>
              <div className="text-gray-300 font-inter text-sm">Exclusive Videos</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-royal-gold">5★</div>
              <div className="text-gray-300 font-inter text-sm">Premium Rating</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
