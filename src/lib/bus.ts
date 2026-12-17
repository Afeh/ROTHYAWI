// Tiny client-side event bus for cross-section actions
// (open video modal, select Get Involved tab, prefill contact subject).

export type BusEvents = {
  "rothyawi:video": { id: string };
  "rothyawi:tab": { id: "donate" | "volunteer" | "partner" };
  "rothyawi:prefill-contact": { subject: string };
  "rothyawi:scroll": { target: string };
};

type Handler<T> = (payload: T) => void;

const listeners = new Map<string, Set<Handler<never>>>();

export function emit<K extends keyof BusEvents>(event: K, payload: BusEvents[K]) {
  const set = listeners.get(event);
  if (!set) return;
  for (const handler of set) {
    (handler as Handler<BusEvents[K]>)(payload);
  }
}

export function on<K extends keyof BusEvents>(event: K, handler: Handler<BusEvents[K]>) {
  const set = (listeners.get(event) ?? new Set()) as Set<Handler<BusEvents[K]>>;
  set.add(handler);
  listeners.set(event, set as Set<Handler<never>>);
  return () => {
    set.delete(handler);
  };
}
