import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { buttonStyles } from "@/components/ui/button-styles";
import Icon from "@/components/ui/Icon";
import { loginSchema, type LoginValues } from "@/schemas/login";
import { Field } from "./Field";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  // Solo front: aquí irá authClient.signIn.email() de Better Auth.
  const onSubmit = () => {};

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
      <Field id="login-email" label="Correo electrónico" icon="mail" error={errors.email?.message}>
        {(control) => (
          <input {...control} {...register("email")} type="email" autoComplete="username" />
        )}
      </Field>

      <Field id="login-password" label="Contraseña" icon="lock" error={errors.password?.message}>
        {(control) => (
          <input
            {...control}
            {...register("password")}
            type="password"
            autoComplete="current-password"
          />
        )}
      </Field>

      <button type="submit" className={`${buttonStyles("dark")} w-full`}>
        <Icon name="login" />
        Iniciar sesión
      </button>

      <p role="status" className="font-medium empty:hidden">
        {isSubmitSuccessful && "El acceso para clientes todavía no está abierto."}
      </p>
    </form>
  );
}
