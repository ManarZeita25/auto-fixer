import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, User } from "lucide-react";
import backgroundImage from "@/assets/background.jpeg";
import logo from "@/assets/logologin.png";
import { useLogin } from "../hooks/useLogin";
import {
  inputClassName,
  pageWrapperClassName,
  cardClassName,
  formContainerClassName,
  logoContainerClassName,
  logoImageClassName,
  formClassName,
  inputIconWrapperClassName,
  passwordIconWrapperClassName,
  iconClassName,
  submitButtonClassName,
  errorTextClassName,
} from "../style";

export default function LoginPage() {
  const { form, onSubmit, loading } = useLogin();

  return (
    <div
      className={pageWrapperClassName}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className={cardClassName}>
        <div className={formContainerClassName}>
          <div className={logoContainerClassName}>
            <img src={logo} alt="Logo" className={logoImageClassName} />
          </div>

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className={formClassName}
          >
            <div className={inputIconWrapperClassName}>
              <User className={iconClassName} />
              <Input
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                {...form.register("email")}
                className={inputClassName}
              />
            </div>

            <div className={passwordIconWrapperClassName}>
              <Lock className={iconClassName} />
              <Input
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                {...form.register("password")}
                className={inputClassName}
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className={submitButtonClassName}
            >
              {loading ? "Loading..." : "SIGN IN"}
            </Button>

            {form.formState.errors.root && (
              <p className={errorTextClassName}>
                {form.formState.errors.root.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
