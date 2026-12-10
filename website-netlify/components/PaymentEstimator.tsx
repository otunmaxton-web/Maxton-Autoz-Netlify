"use client";

import { useId, useMemo, useState } from "react";
import { Info } from "lucide-react";
import { monthlyPayment } from "@/lib/finance";

const moneyFormat = new Intl.NumberFormat("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = (value: number) => `$${moneyFormat.format(value)}`;

type Estimate =
  | { ok: true; payment: number; financed: number; interest: number }
  | { ok: false; message: string };

function estimate(price: string, down: string, rate: string, months: string): Estimate {
  const p = Number(price);
  const d = down === "" ? 0 : Number(down);
  const r = Number(rate);
  const n = Number(months);

  if (price === "" || !Number.isFinite(p) || p <= 0) {
    return { ok: false, message: "Enter a vehicle price to see an estimate." };
  }
  if (!Number.isFinite(d) || d < 0) return { ok: false, message: "The down payment cannot be negative." };
  if (d > p) return { ok: false, message: "The down payment cannot be more than the vehicle price." };
  if (rate === "" || !Number.isFinite(r) || r < 0 || r > 60) {
    return { ok: false, message: "Enter an annual interest rate between 0% and 60%." };
  }
  if (!Number.isInteger(n) || n < 1 || n > 120) {
    return { ok: false, message: "Enter a loan duration between 1 and 120 months." };
  }

  const financed = p - d;
  const payment = monthlyPayment(financed, r, n);
  return { ok: true, payment, financed, interest: Math.max(0, payment * n - financed) };
}

/**
 * Illustration-only payment estimator. Everything is calculated in the
 * visitor's browser. Nothing typed here is collected, stored or sent anywhere.
 *
 * `price` is null when the vehicle's price has not been confirmed, in which
 * case the visitor types their own figure.
 */
export default function PaymentEstimator({ price }: { price: number | null }) {
  const id = useId();
  const [vehiclePrice, setVehiclePrice] = useState(price === null ? "" : String(price));
  const [down, setDown] = useState("0");
  const [rate, setRate] = useState("8");
  const [months, setMonths] = useState("36");

  const result = useMemo(() => estimate(vehiclePrice, down, rate, months), [vehiclePrice, down, rate, months]);

  return (
    <section className="card p-5 sm:p-6" aria-labelledby={`${id}-title`} data-testid="payment-estimator">
      <h2 id={`${id}-title`} className="font-display text-xl font-extrabold tracking-tight text-ink">
        Monthly payment estimator
      </h2>
      <p className="mt-1 text-sm text-muted">
        Example figures only. Change them to match your own budget and the rate your lender quotes you.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-price`} className="label">
            Vehicle price (CAD)
          </label>
          <input
            id={`${id}-price`}
            type="number"
            inputMode="decimal"
            min={0}
            step={100}
            value={vehiclePrice}
            onChange={(event) => setVehiclePrice(event.target.value)}
            placeholder={price === null ? "Price to be confirmed" : undefined}
            className="input"
            data-testid="estimator-price"
          />
        </div>
        <div>
          <label htmlFor={`${id}-down`} className="label">
            Down payment (CAD)
          </label>
          <input
            id={`${id}-down`}
            type="number"
            inputMode="decimal"
            min={0}
            step={100}
            value={down}
            onChange={(event) => setDown(event.target.value)}
            className="input"
            data-testid="estimator-down"
          />
        </div>
        <div>
          <label htmlFor={`${id}-rate`} className="label">
            Annual interest rate (%)
          </label>
          <input
            id={`${id}-rate`}
            type="number"
            inputMode="decimal"
            min={0}
            max={60}
            step={0.1}
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            className="input"
            data-testid="estimator-rate"
          />
        </div>
        <div>
          <label htmlFor={`${id}-months`} className="label">
            Loan duration (months)
          </label>
          <input
            id={`${id}-months`}
            type="number"
            inputMode="numeric"
            min={1}
            max={120}
            step={1}
            value={months}
            onChange={(event) => setMonths(event.target.value)}
            className="input"
            data-testid="estimator-months"
          />
        </div>
      </div>

      <div className="mt-5 rounded-lg bg-surface p-4" role="status" aria-live="polite" data-testid="estimator-result">
        {result.ok ? (
          <>
            <p className="text-sm text-muted">Estimated monthly payment</p>
            <p className="font-display text-3xl font-extrabold tracking-tight text-ink" data-testid="estimator-payment">
              {money(result.payment)}
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-line pt-3 text-sm">
              <div>
                <dt className="text-muted">Amount borrowed</dt>
                <dd className="font-semibold text-ink" data-testid="estimator-financed">
                  {money(result.financed)}
                </dd>
              </div>
              <div>
                <dt className="text-muted">Total interest</dt>
                <dd className="font-semibold text-ink" data-testid="estimator-interest">
                  {money(result.interest)}
                </dd>
              </div>
            </dl>
          </>
        ) : (
          <p className="text-sm text-ink" data-testid="estimator-message">
            {result.message}
          </p>
        )}
      </div>

      <div
        className="mt-5 flex gap-3 rounded-lg border border-brand-100 bg-brand-50 p-4"
        role="note"
        data-testid="estimator-disclaimer"
      >
        <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-700" />
        <p className="text-sm font-medium leading-relaxed text-ink">
          This calculator is for illustration only. Maxton Autoz does not provide financing approval or guarantee
          loan availability. Actual financing terms depend on the lender and buyer.
        </p>
      </div>
    </section>
  );
}
