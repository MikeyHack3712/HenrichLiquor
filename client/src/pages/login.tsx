import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Crown, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { loginSchema } from "@shared/schema";
import { z } from "zod";

type LoginFormData = z.infer<typeof loginSchema>;

export default function Login() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginFormData) => {
      const response = await apiRequest("POST", "/api/auth/login", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Welcome back!",
        description: data.message,
      });
      setLocation("/");
    },
    onError: (error: any) => {
      toast({
        title: "Login Failed",
        description: error.message || "Please check your credentials and try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-luxury-gradient flex items-center justify-center p-4">
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20" 
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
          }}
        />
      </div>

      <motion.div 
        className="glass-morphism rounded-2xl p-8 md:p-12 w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="text-center mb-8">
          <Crown className="text-royal-gold text-5xl mb-4 mx-auto" />
          <h1 className="font-playfair text-3xl font-bold text-white mb-2">
            Welcome Back
          </h1>
          <p className="font-inter text-gray-300">
            Sign in to your royal account
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-white font-inter text-sm mb-2">
              Email Address
            </label>
            <input
              {...form.register("email")}
              type="email"
              id="email"
              className="w-full px-4 py-3 bg-charcoal/70 border border-royal-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-royal-gold focus:outline-none focus:ring-2 focus:ring-royal-gold/20 transition-all duration-300 font-inter"
              placeholder="your.email@example.com"
            />
            {form.formState.errors.email && (
              <p className="text-red-400 text-sm mt-1">{form.formState.errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-white font-inter text-sm mb-2">
              Password
            </label>
            <div className="relative">
              <input
                {...form.register("password")}
                type={showPassword ? "text" : "password"}
                id="password"
                className="w-full px-4 py-3 pr-12 bg-charcoal/70 border border-royal-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-royal-gold focus:outline-none focus:ring-2 focus:ring-royal-gold/20 transition-all duration-300 font-inter"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-royal-gold transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {form.formState.errors.password && (
              <p className="text-red-400 text-sm mt-1">{form.formState.errors.password.message}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full bg-gold-gradient text-luxury-black px-8 py-3 rounded-lg font-inter font-semibold hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50"
          >
            {loginMutation.isPending ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-300 font-inter text-sm">
            Don't have an account?{" "}
            <Link href="/register" className="text-royal-gold hover:text-champagne transition-colors">
              Create one here
            </Link>
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link 
            href="/" 
            className="text-gray-400 hover:text-royal-gold transition-colors font-inter text-sm"
          >
            ← Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}