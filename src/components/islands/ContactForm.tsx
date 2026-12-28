import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { buttonStyles } from "@/components/ui/button-styles";
import Icon from "@/components/ui/Icon";
import { topics } from "@/data/topics";
import { contactSchema, type ContactValues } from "@/schemas/contact";
import { useContactTopic } from "@/stores/contact-topic";
import { Field } from "./Field";

export default function ContactForm() {
  const topic = useContactTopic((state) => state.topic);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitSuccessful },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { topic: topic ?? "otro" },
  });

  useEffect(() => {
    if (topic) setValue("topic", topic);
  }, [topic, setValue]);

  // Solo front: valida, pero todavía no envía. Conectar aquí el servicio de envío.
  const onSubmit = () => {};

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-6 md:grid-cols-2">
      <Field id="contact-name" label="Nombre" icon="person" error={errors.name?.message}>
        {(control) => <input {...control} {...register("name")} autoComplete="name" />}
      </Field>

      <Field id="contact-company" label="Empresa" icon="company" error={errors.company?.message}>
        {(control) => (
          <input {...control} {...register("company")} autoComplete="organization" />
        )}
      </Field>

      <Field id="contact-email" label="Correo electrónico" icon="mail" error={errors.email?.message}>
        {(control) => (
          <input {...control} {...register("email")} type="email" autoComplete="email" />
        )}
      </Field>

      <Field id="contact-topic" label="Tema" icon="tag" error={errors.topic?.message}>
        {(control) => (
          <select {...control} {...register("topic")}>
            {topics.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        )}
      </Field>

      <div className="md:col-span-2">
        <Field id="contact-message" label="Qué quiere resolver" icon="message" error={errors.message?.message}>
          {(control) => (
            <textarea {...control} {...register("message")} rows={5} data-lenis-prevent />
          )}
        </Field>
      </div>

      <div className="md:col-span-2">
        <button type="submit" className={`${buttonStyles("dark")} w-full md:w-auto`}>
          <Icon name="send" />
          Solicitar diagnóstico
        </button>
        <p role="status" className="mt-4 font-medium empty:hidden">
          {isSubmitSuccessful &&
            "Los datos son correctos, pero el envío aún no está activo. Su solicitud no se ha enviado."}
        </p>
      </div>
    </form>
  );
}
