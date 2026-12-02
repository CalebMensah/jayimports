import { HiOutlineExclamation, HiOutlineSparkles } from "react-icons/hi";
import { daysUntil, type CurrentBatch } from "@/lib/batches";

export function BatchBanner({ batch }: { batch: CurrentBatch }) {
  // No batch is open: make this impossible to miss
  if (!batch) {
    return (
      <div
        role="status"
        className="mb-6 rounded-lg border border-amber-300 border-l-4 border-l-amber-500 bg-amber-50 px-4 py-3 md:px-5 md:py-4"
      >
        <div className="flex items-start gap-3">
          <HiOutlineExclamation className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="text-sm font-semibold text-amber-900 md:text-base">Our current batch is closed</p>
            <p className="mt-1 text-sm leading-relaxed text-amber-800">
              You can still place your order. It will be added to our next batch as soon as it opens.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const daysLeft = daysUntil(batch.target_closes_at);
  const isUrgent = daysLeft !== null && daysLeft <= 10 && daysLeft >= 0;
  const isPast = daysLeft !== null && daysLeft < 0;

  return (
    <div
      className={`rounded px-4 py-3 mb-6 flex items-center justify-between gap-3 text-sm ${
        isUrgent
          ? "bg-amber-50 border border-amber-200 text-amber-800"
          : "bg-turquoise/10 border border-turquoise/20 text-navy-700"
      }`}
    >
      <div className="flex items-center gap-2">
        <HiOutlineSparkles className={`w-4 h-4 shrink-0 ${isUrgent ? "text-amber-600" : "text-turquoise-dark"}`} />
        <span><strong>{batch.name}</strong> is open for orders</span>
      </div>
      {daysLeft !== null && !isPast && (
        <span className={`text-xs font-medium whitespace-nowrap ${isUrgent ? "text-amber-700" : "text-navy-500"}`}>
          {daysLeft === 0 ? "Closes today" : `${daysLeft} day${daysLeft === 1 ? "" : "s"} left`}
        </span>
      )}
    </div>
  );
}
