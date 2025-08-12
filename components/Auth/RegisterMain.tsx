import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { IoBookOutline } from "react-icons/io5";
import { getErrorMessage } from "@/lib/utils";
import { AxiosError } from "axios";
import { useLogin } from "@/services/auth/useLogin";
import { useRouter } from "next/router";
import { Checkbox } from "../ui/checkbox";
import ButtonWithUnderLine from "../Common/ButtonWithUnderLine";

const RegisterMain = () => {
  const router = useRouter();

  const { mutateAsync, isPending } = useLogin();
  const [error, setError] = useState<string | null>(null);
  const [agreed, setAgreed] = useState<boolean>(false);

  const registerSchema = z
    .object({
      name: z
        .string()
        .min(3, "Name must be at least 3 characters long")
        .max(100, "Name must not be 100 characters long"),
      email: z.string().email(),
      password: z
        .string()
        .min(8, "Password must be at least 8 characters long")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/\d/, "Password must contain at least one digit"),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords must match",
      path: ["confirmPassword"],
    });

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof registerSchema>) => {
    try {
      setError(null);
      await mutateAsync(values);
    } catch (error: unknown) {
      if (error instanceof AxiosError && error.response) {
        setError(getErrorMessage(error.response.data));
      } else {
        setError("An unexpected error occurred");
      }
    }
  };

  return (
    <Card className="border md:min-w-[480px] shadow-none">
      <CardHeader className="flex items-center justify-center text-center px-7">
        <CardTitle className="text-2xl">Create an account !</CardTitle>
      </CardHeader>

      <CardContent className="px-7">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              name="name"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Full Name <span className="text-red-900">*</span>{" "}
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="text"
                      placeholder="Enter your name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="email"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Email <span className="text-red-900">*</span>{" "}
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      placeholder="Enter email address"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="password"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Password <span className="text-red-700">*</span>{" "}
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      placeholder="Enter password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="confirmPassword"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Confirm Password <span className="text-red-700">*</span>{" "}
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      placeholder="Enter confirm password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-between items-center mb-6">
              <Checkbox
                label={"I agree to terms & Policy."}
                onCheckedChange={() => setAgreed((prev) => !prev)}
              />
              <Button
                type="button"
                variant="ghost"
                className="text-sm text-gray-500 font-normal"
                onClick={() => router.push("/terms-and-conditions")}
              >
                <IoBookOutline /> Learn More
              </Button>
            </div>
            {error && (
              <div className="flex items-center">
                <AlertTriangle className="size-5 text-red-700 mr-2" />
                <p className="text-red-700 text-sm font-medium">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isPending || !agreed}
            >
              {isPending ? (
                <span className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></span>
              ) : (
                "Submit & Register"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>

      <CardContent className="px-7 text-gray-600 text-sm flex items-center justify-center gap-y-4">
        <p>Already have an account ? </p>
        <ButtonWithUnderLine
          title={"Login"}
          className={"btn ms-2 text-primary relative inline-block"}
          url={"/login"}
        />
      </CardContent>
    </Card>
  );
};
export default RegisterMain;
