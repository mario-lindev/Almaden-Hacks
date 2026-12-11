import { EVENT_LINKS } from "@/lib/event";
import Icon from "./Icon";

type EventActionsProps = {
  kind?: "register" | "discord";
  className?: string;
};

export default function EventActions({
  kind = "register",
  className = "button",
}: EventActionsProps) {
  if (kind === "discord") {
    return (
      <a className={className} href={EVENT_LINKS.discord} target="_blank" rel="noreferrer">
        Join our Discord<Icon name="arrow-up-right" />
      </a>
    );
  }

  return (
    <a
      className={className}
      href={EVENT_LINKS.registration}
      target="_blank"
      rel="noreferrer"
    >
      Register<Icon name="arrow-up-right" />
    </a>
  );
}
