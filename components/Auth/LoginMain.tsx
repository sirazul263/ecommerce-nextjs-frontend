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
import { AlertTriangle, Eye, EyeOff } from "lucide-react";
import { getErrorMessage } from "@/lib/utils";
import { AxiosError } from "axios";
import { useLogin } from "@/services/auth/useLogin";
import { Checkbox } from "../ui/checkbox";
import ButtonWithUnderLine from "../Common/ButtonWithUnderLine";
import ForgotPasswordModal from "./ForgotPasswordModal";

const LoginMain = () => {
  const { mutateAsync, isPending } = useLogin();
  const [showForgetPassword, setShowForgetPassword] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loginSchema = z.object({
    email: z.string().email(),
    password: z
      .string()
      .min(1, "Password must be at least 1 characters")
      .max(256, "Password must be at best 256 characters"),
  });
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof loginSchema>) => {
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
    <Card className="border md:min-w-[480px] shadow-none my-5">
      <CardHeader className="flex items-center justify-center text-center px-7 ">
        <CardTitle className="text-2xl">Welcome back !</CardTitle>
      </CardHeader>

      <CardContent className="px-7">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
            <div className="flex justify-between items-center mb-6">
              <Checkbox label={"Remember me"} />
              <Button
                type="button"
                variant="ghost"
                className="text-sm text-gray-500 font-normal"
                onClick={() => setShowForgetPassword(true)}
              >
                Forgot password?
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
              disabled={isPending}
            >
              {isPending ? (
                <span className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></span>
              ) : (
                "Login"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>

      <CardContent className="px-7 text-gray-600 text-sm flex items-center justify-center gap-y-4">
        <p>Don&apos;t have an account ? </p>
        <ButtonWithUnderLine
          title={"Sign up"}
          className={"btn ms-2 text-primary relative inline-block"}
          url={"/register"}
        />
      </CardContent>
      {showForgetPassword && (
        <ForgotPasswordModal
          show={showForgetPassword}
          setShow={setShowForgetPassword}
        />
      )}
    </Card>
  );
};
export default LoginMain;
