import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, Gift, Trophy, Star, Sparkles, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { codeRedemptionSchema, type CodeRedemptionForm } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface RedemptionResult {
  success: boolean;
  message: string;
  prize?: {
    type: string;
    value: string;
    description?: string;
  };
}

export default function BottleCode() {
  const [redemptionResult, setRedemptionResult] = useState<RedemptionResult | null>(null);
  const { toast } = useToast();

  const form = useForm<CodeRedemptionForm>({
    resolver: zodResolver(codeRedemptionSchema),
    defaultValues: {
      code: "",
      email: "",
      firstName: "",
      lastName: "",
    },
  });

  const redeemCodeMutation = useMutation({
    mutationFn: async (data: CodeRedemptionForm) => {
      const response = await fetch("/api/bottle-codes/redeem", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!response.ok) {
        throw new Error("Failed to redeem code");
      }
      
      return await response.json() as RedemptionResult;
    },
    onSuccess: (data) => {
      setRedemptionResult(data);
      if (data.success) {
        toast({
          title: "Congratulations!",
          description: data.message,
        });
        form.reset();
      } else {
        toast({
          title: "Code Invalid",
          description: data.message,
          variant: "destructive",
        });
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: "Failed to process bottle code. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: CodeRedemptionForm) => {
    redeemCodeMutation.mutate(data);
  };

  const getPrizeIcon = (prizeType: string) => {
    switch (prizeType) {
      case "grand_prize":
        return <Trophy className="text-royal-gold" size={48} />;
      case "merchandise":
        return <Gift className="text-blue-500" size={48} />;
      case "discount":
        return <Star className="text-green-500" size={48} />;
      default:
        return <Sparkles className="text-gray-400" size={48} />;
    }
  };

  const getPrizeColor = (prizeType: string) => {
    switch (prizeType) {
      case "grand_prize":
        return "from-royal-gold to-yellow-400";
      case "merchandise":
        return "from-blue-500 to-blue-400";
      case "discount":
        return "from-green-500 to-green-400";
      default:
        return "from-gray-500 to-gray-400";
    }
  };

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
              BOTTLE CODE VERIFICATION
            </div>
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-4">
              Enter Your <span className="text-royal-gold">Bottle Code</span>
            </h1>
            <p className="font-inter text-xl text-gray-300 max-w-2xl mx-auto">
              Found a code inside your Krémétis bottle? Enter it below to see if you've won an exclusive prize!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Code Entry Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="glass-morphism border-royal-gold/20">
                <CardHeader>
                  <CardTitle className="font-playfair text-2xl text-white">
                    Redeem Your Code
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="code"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Bottle Code</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter your bottle code"
                                className="bg-white/10 border-gray-600 text-white placeholder:text-gray-400 focus:bg-white/20 focus:border-royal-gold"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">First Name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="First name"
                                  className="bg-white/10 border-gray-600 text-white placeholder:text-gray-400 focus:bg-white/20 focus:border-royal-gold"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white">Last Name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Last name"
                                  className="bg-white/10 border-gray-600 text-white placeholder:text-gray-400 focus:bg-white/20 focus:border-royal-gold"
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
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Email Address</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="your@email.com"
                                className="bg-white/10 border-gray-600 text-white placeholder:text-gray-400 focus:bg-white/20 focus:border-royal-gold"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full bg-gold-gradient text-luxury-black font-semibold py-3 rounded-lg hover:shadow-lg hover:shadow-royal-gold/25 transition-all duration-300"
                        disabled={redeemCodeMutation.isPending}
                      >
                        {redeemCodeMutation.isPending ? "Checking Code..." : "Redeem Code"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Prize Display or Instructions */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {redemptionResult ? (
                <Card className="glass-morphism border-royal-gold/20">
                  <CardContent className="p-8 text-center">
                    <div className="mb-6">
                      {redemptionResult.success ? (
                        <CheckCircle className="text-green-500 mx-auto" size={64} />
                      ) : (
                        <XCircle className="text-red-500 mx-auto" size={64} />
                      )}
                    </div>

                    {redemptionResult.success && redemptionResult.prize ? (
                      <div className="space-y-4">
                        <div className="mb-4">
                          {getPrizeIcon(redemptionResult.prize.type)}
                        </div>
                        
                        <div className={`inline-block bg-gradient-to-r ${getPrizeColor(redemptionResult.prize.type)} text-white px-4 py-2 rounded-full font-semibold text-sm mb-4`}>
                          {redemptionResult.prize.type.toUpperCase().replace('_', ' ')}
                        </div>
                        
                        <h3 className="font-playfair text-2xl font-bold text-white mb-2">
                          Congratulations!
                        </h3>
                        <p className="text-royal-gold text-xl font-semibold mb-2">
                          {redemptionResult.prize.value}
                        </p>
                        {redemptionResult.prize.description && (
                          <p className="text-gray-300 text-sm">
                            {redemptionResult.prize.description}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <h3 className="font-playfair text-xl font-bold text-white">
                          {redemptionResult.success ? "Code Redeemed!" : "Invalid Code"}
                        </h3>
                        <p className="text-gray-300">
                          {redemptionResult.message}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="glass-morphism border-royal-gold/20">
                  <CardContent className="p-8">
                    <h3 className="font-playfair text-2xl font-semibold text-white mb-6">
                      How to Find Your Code
                    </h3>
                    
                    <div className="space-y-4 text-gray-300">
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 rounded-full bg-royal-gold text-luxury-black flex items-center justify-center text-sm font-bold mt-0.5">
                          1
                        </div>
                        <p>Look inside the cap or bottle neck of your Krémétis bottle</p>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 rounded-full bg-royal-gold text-luxury-black flex items-center justify-center text-sm font-bold mt-0.5">
                          2
                        </div>
                        <p>Find the unique alphanumeric code printed on the label</p>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 rounded-full bg-royal-gold text-luxury-black flex items-center justify-center text-sm font-bold mt-0.5">
                          3
                        </div>
                        <p>Enter the code exactly as shown, including any dashes or spaces</p>
                      </div>
                    </div>

                    <div className="mt-8 p-4 bg-royal-gold/10 rounded-lg border border-royal-gold/20">
                      <h4 className="font-semibold text-royal-gold mb-2">Possible Prizes:</h4>
                      <ul className="text-sm text-gray-300 space-y-1">
                        <li>• Exclusive Krémétis merchandise</li>
                        <li>• Discounts on future purchases</li>
                        <li>• VIP tasting experiences</li>
                        <li>• Grand prize surprises</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}