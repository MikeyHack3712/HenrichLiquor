import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Crown, Package, Shield, Clock } from "lucide-react";
import { Link } from "wouter";

const preorderSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  quantity: z.number().min(1, "Quantity must be at least 1").max(6, "Maximum 6 bottles per order"),
  shippingAddress: z.string().min(10, "Please enter your full shipping address"),
  city: z.string().min(2, "Please enter your city"),
  state: z.string().min(2, "Please enter your state"),
  zipCode: z.string().min(5, "Please enter a valid zip code"),
  agreeToTerms: z.boolean().refine(val => val === true, "You must agree to the terms"),
});

type PreorderFormData = z.infer<typeof preorderSchema>;

export default function Preorder() {
  const { toast } = useToast();
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  
  const form = useForm<PreorderFormData>({
    resolver: zodResolver(preorderSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      quantity: 1,
      shippingAddress: "",
      city: "",
      state: "",
      zipCode: "",
      agreeToTerms: false,
    },
  });

  const preorderMutation = useMutation({
    mutationFn: async (data: PreorderFormData) => {
      const response = await apiRequest("POST", "/api/preorders", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Preorder Confirmed!",
        description: "Welcome to the Royal Circle. You'll receive updates about your Krémétis preorder.",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Preorder Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: PreorderFormData) => {
    preorderMutation.mutate(data);
  };

  const basePrice = 49.99;
  const totalPrice = basePrice * selectedQuantity;
  const savings = (89.99 - 49.99) * selectedQuantity;

  return (
    <div className="min-h-screen bg-luxury-gradient">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link href="/">
            <Button variant="ghost" className="text-royal-gold hover:text-white mb-8">
              <ArrowLeft className="mr-2" size={20} />
              Back to Home
            </Button>
          </Link>

          <div className="text-center mb-12">
            <div className="inline-block bg-royal-gold text-luxury-black px-6 py-2 rounded-full font-inter font-semibold text-sm mb-4">
              COMING SOON
            </div>
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-4">
              Preorder <span className="text-royal-gold">Krémétis</span>
            </h1>
            <p className="font-inter text-xl text-gray-300 max-w-2xl mx-auto">
              Inspired by Henri Christophe's unshakeable spirit, Krémétis is more than a liqueur—it's a liquid symbol of resilience. Reserve your bottle and join a legacy of freedom and cultural pride.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Summary */}
            <div className="space-y-6">
              <div className="glass-morphism rounded-2xl p-8">
                <h3 className="font-playfair text-2xl font-semibold text-white mb-6">Your Order</h3>
                
                <div className="bg-luxury-black/30 rounded-lg p-6 border border-royal-gold/20 mb-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=300" 
                      alt="Krémétis Premium Cream Liquor" 
                      className="w-20 h-30 object-cover rounded-lg" 
                    />
                    <div className="flex-1">
                      <h4 className="font-playfair text-xl text-white">Krémétis Premium Edition</h4>
                      <p className="text-gray-300 text-sm">750ml | 15% ABV | Dairy-Free Coconut | Limited First Release</p>
                      <p className="text-royal-gold text-sm mt-1">✓ Vegan ✓ Lactose-Free ✓ First Royal Dairy-Free | Expected: Summer 2025</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-lg">
                    <span className="text-white">Quantity: {selectedQuantity}</span>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-royal-gold">${totalPrice.toFixed(2)}</div>
                      {savings > 0 && (
                        <div className="text-green-400 text-sm">Save ${savings.toFixed(2)}</div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Package className="text-royal-gold" size={20} />
                    <span>Free shipping on all preorders</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Shield className="text-royal-gold" size={20} />
                    <span>Secure payment processing</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Clock className="text-royal-gold" size={20} />
                    <span>No charge until shipment</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Preorder Form */}
            <div className="glass-morphism rounded-2xl p-8">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-white font-inter">
                      First Name
                    </Label>
                    <Input
                      {...form.register("firstName")}
                      id="firstName"
                      className="bg-white/90 text-black border-royal-gold/30 focus:border-royal-gold"
                      placeholder="John"
                    />
                    {form.formState.errors.firstName && (
                      <p className="text-red-400 text-sm mt-1">{form.formState.errors.firstName.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="lastName" className="text-white font-inter">
                      Last Name
                    </Label>
                    <Input
                      {...form.register("lastName")}
                      id="lastName"
                      className="bg-white/90 text-black border-royal-gold/30 focus:border-royal-gold"
                      placeholder="Doe"
                    />
                    {form.formState.errors.lastName && (
                      <p className="text-red-400 text-sm mt-1">{form.formState.errors.lastName.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-white font-inter">
                    Email Address
                  </Label>
                  <Input
                    {...form.register("email")}
                    type="email"
                    id="email"
                    className="bg-white/90 text-black border-royal-gold/30 focus:border-royal-gold"
                    placeholder="john.doe@example.com"
                  />
                  {form.formState.errors.email && (
                    <p className="text-red-400 text-sm mt-1">{form.formState.errors.email.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="text-white font-inter">
                      Phone Number
                    </Label>
                    <Input
                      {...form.register("phone")}
                      id="phone"
                      className="bg-white/90 text-black border-royal-gold/30 focus:border-royal-gold"
                      placeholder="(555) 123-4567"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-red-400 text-sm mt-1">{form.formState.errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="quantity" className="text-white font-inter">
                      Quantity
                    </Label>
                    <Select
                      value={selectedQuantity.toString()}
                      onValueChange={(value) => {
                        const qty = parseInt(value);
                        setSelectedQuantity(qty);
                        form.setValue("quantity", qty);
                      }}
                    >
                      <SelectTrigger className="bg-white/90 text-black border-royal-gold/30">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? "bottle" : "bottles"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="shippingAddress" className="text-white font-inter">
                    Shipping Address
                  </Label>
                  <Input
                    {...form.register("shippingAddress")}
                    id="shippingAddress"
                    className="bg-white/90 text-black border-royal-gold/30 focus:border-royal-gold"
                    placeholder="123 Royal Street"
                  />
                  {form.formState.errors.shippingAddress && (
                    <p className="text-red-400 text-sm mt-1">{form.formState.errors.shippingAddress.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city" className="text-white font-inter">
                      City
                    </Label>
                    <Input
                      {...form.register("city")}
                      id="city"
                      className="bg-white/90 text-black border-royal-gold/30 focus:border-royal-gold"
                      placeholder="New Orleans"
                    />
                    {form.formState.errors.city && (
                      <p className="text-red-400 text-sm mt-1">{form.formState.errors.city.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="state" className="text-white font-inter">
                      State
                    </Label>
                    <Input
                      {...form.register("state")}
                      id="state"
                      className="bg-white/90 text-black border-royal-gold/30 focus:border-royal-gold"
                      placeholder="LA"
                    />
                    {form.formState.errors.state && (
                      <p className="text-red-400 text-sm mt-1">{form.formState.errors.state.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="zipCode" className="text-white font-inter">
                      Zip Code
                    </Label>
                    <Input
                      {...form.register("zipCode")}
                      id="zipCode"
                      className="bg-white/90 text-black border-royal-gold/30 focus:border-royal-gold"
                      placeholder="70116"
                    />
                    {form.formState.errors.zipCode && (
                      <p className="text-red-400 text-sm mt-1">{form.formState.errors.zipCode.message}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="agreeToTerms"
                    checked={form.watch("agreeToTerms")}
                    onCheckedChange={(checked) => form.setValue("agreeToTerms", checked as boolean)}
                    className="border-royal-gold"
                  />
                  <Label htmlFor="agreeToTerms" className="text-gray-300 text-sm">
                    I agree to the terms and conditions and am 21+ years of age
                  </Label>
                </div>
                {form.formState.errors.agreeToTerms && (
                  <p className="text-red-400 text-sm">{form.formState.errors.agreeToTerms.message}</p>
                )}

                <Button
                  type="submit"
                  disabled={preorderMutation.isPending}
                  className="w-full bg-gold-gradient text-luxury-black py-4 text-lg font-semibold hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300"
                >
                  {preorderMutation.isPending ? "Processing..." : `Reserve Now - $${totalPrice.toFixed(2)}`}
                </Button>

                <p className="text-gray-400 text-xs text-center">
                  * You will not be charged until your order ships. Cancel anytime before shipment.
                </p>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}