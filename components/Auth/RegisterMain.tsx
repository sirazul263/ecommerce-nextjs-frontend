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
import { AlertTriangle, CheckCircle, Eye, EyeOff } from "lucide-react";
import { IoBookOutline } from "react-icons/io5";
import { getErrorMessage } from "@/lib/utils";
import { AxiosError } from "axios";
import { useRouter } from "next/router";
import { Checkbox } from "../ui/checkbox";
import ButtonWithUnderLine from "../Common/ButtonWithUnderLine";
import { useRegister } from "@/services/auth/useRegister";

const RegisterMain = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const { mutateAsync, isPending } = useRegister();
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [agreed, setAgreed] = useState<boolean>(false);

  const registerSchema = z
    .object({
      firstName: z
        .string()
        .min(3, "First Name must be at least 3 characters long")
        .max(100, "First Name must not be 100 characters long"),
      lastName: z
        .string()
        .min(3, "Last Name must be at least 3 characters long")
        .max(100, "Last Name must not be 100 characters long"),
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
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof registerSchema>) => {
    try {
      setError(null);
      const res = await mutateAsync(values);
      if (res.status === 1) {
        setSubmitted(true);
      }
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

      {submitted ? (
        <CardContent className="px-7 text-gray-600 text-sm flex flex-col items-center justify-center gap-y-4">
          <div className="gap-3 p-4 border border-green-300 bg-green-50 rounded-md max-w-md mx-auto">
            {/* Success Icon */}
            <CheckCircle className="w-6 h-6 text-green-600 mt-1" />

            {/* Message */}
            <div className="flex-1">
              <p className="font-semibold text-green-700">
                You have successfully registered.
              </p>
              <p className="font-semibold text-green-700">
                A verification email has been sent to your email
              </p>
              <p className="text-green-700 text-sm">
                Please verify in to Continue.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center mt-4">
            <Button onClick={() => router.push("/")}>Home</Button>
          </div>
        </CardContent>
      ) : (
        <>
          {" "}
          <CardContent className="px-7">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <FormField
                  name="firstName"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        First Name <span className="text-red-900">*</span>{" "}
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="text"
                          placeholder="Enter your first name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  name="lastName"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Last Name <span className="text-red-900">*</span>{" "}
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="text"
                          placeholder="Enter your last name"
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
                        Password <span className="text-red-700">*</span>
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter password"
                            className="pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                          >
                            {showPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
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
                        Confirm Password <span className="text-red-700">*</span>
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Enter confirm password"
                            className="pr-10"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setShowConfirmPassword((prev) => !prev)
                            }
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                          >
                            {showConfirmPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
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
        </>
      )}
    </Card>
  );
};
export default RegisterMain;
