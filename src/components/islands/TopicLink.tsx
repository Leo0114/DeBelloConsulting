import type { ReactNode } from "react";
import { buttonStyles, type ButtonVariant } from "@/components/ui/button-styles";
import { sectionHref } from "@/config/site";
import type { TopicId } from "@/data/topics";
import { useContactTopic } from "@/stores/contact-topic";

interface TopicLinkProps {
  topic: TopicId;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

/** Enlace al formulario que deja elegido el tema. Sin JavaScript sigue siendo un ancla. */
export default function TopicLink({
  topic,
  children,
  variant,
  className = "",
}: TopicLinkProps) {
  const setTopic = useContactTopic((state) => state.setTopic);

  return (
    <a
      href={sectionHref("contact")}
      onClick={() => setTopic(topic)}
      className={`${buttonStyles(variant)} ${className}`}
    >
      {children}
    </a>
  );
}
