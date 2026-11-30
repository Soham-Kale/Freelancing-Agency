import type { ServiceId } from "@/lib/data/services";

/** Lets "Start a project" buttons preselect a service in the contact form. */
export const SELECT_SERVICE_EVENT = "fa:select-service";

export function selectService(id: ServiceId) {
  window.dispatchEvent(new CustomEvent<ServiceId>(SELECT_SERVICE_EVENT, { detail: id }));
}
