import { useState, type SubmitEvent } from 'react';

export interface BookingFormProps {
  tripTypes: { id: string; title: string }[];
  email: string;
  phone: string;
}

type Fields = {
  name: string;
  email: string;
  phone: string;
  tripType: string;
  destination: string;
  date: string;
  passengers: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

type Result = {
  mailto: string;
  text: string;
};

const initialFields: Fields = {
  name: '',
  email: '',
  phone: '',
  tripType: '',
  destination: '',
  date: '',
  passengers: '',
  message: '',
};

const fieldOrder: (keyof Fields)[] = [
  'name',
  'email',
  'tripType',
  'destination',
  'passengers',
];

function validate(fields: Fields): Errors {
  const errors: Errors = {};

  if (!fields.name.trim()) {
    errors.name = 'Ange ditt namn.';
  }

  if (!fields.email.trim()) {
    errors.email = 'Ange din e-postadress.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) {
    errors.email = 'Ange en giltig e-postadress.';
  }

  if (!fields.tripType) {
    errors.tripType = 'Välj typ av resa.';
  }

  if (!fields.destination.trim()) {
    errors.destination = 'Ange vart ni vill åka.';
  }

  if (
    fields.passengers &&
    (!/^\d+$/.test(fields.passengers) || Number(fields.passengers) < 1)
  ) {
    errors.passengers = 'Ange antal resenärer som en siffra.';
  }

  return errors;
}

function inputClass(invalid: boolean): string {
  return [
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none transition placeholder:text-ink-soft/60',
    invalid
      ? 'border-red-400 ring-2 ring-red-500/15'
      : 'border-brand-900/15 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25',
  ].join(' ');
}

export default function BookingForm({
  tripTypes,
  email,
  phone,
}: BookingFormProps) {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);

  const update = (key: keyof Fields, value: string) => {
    setFields((previous) => ({ ...previous, [key]: value }));

    if (errors[key]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);

    const nextErrors = validate(fields);
    setErrors(nextErrors);

    const firstInvalid = fieldOrder.find((key) => nextErrors[key]);
    if (firstInvalid) {
      requestAnimationFrame(() => {
        document.getElementById(`booking-${firstInvalid}`)?.focus();
      });
      return;
    }

    const tripTitle =
      tripTypes.find((trip) => trip.id === fields.tripType)?.title ?? 'Bussresa';

    const subject = `Offertförfrågan – ${tripTitle} till ${fields.destination}`;

    const lines = [
      `Namn: ${fields.name.trim()}`,
      `E-post: ${fields.email.trim()}`,
      fields.phone.trim() && `Telefon: ${fields.phone.trim()}`,
      `Typ av resa: ${tripTitle}`,
      `Destination: ${fields.destination.trim()}`,
      fields.date && `Önskat datum: ${fields.date}`,
      fields.passengers && `Antal resenärer: ${fields.passengers}`,
      '',
      'Meddelande:',
      fields.message.trim() || '(Inget meddelande)',
    ]
      .filter(Boolean)
      .join('\r\n');

    const mailto = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines)}`;

    setResult({
      mailto,
      text: `Till: ${email}\r\nÄmne: ${subject}\r\n\r\n${lines}`,
    });

    window.location.href = mailto;
  };

  const copyRequest = async () => {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const startOver = () => {
    setFields(initialFields);
    setErrors({});
    setAttempted(false);
    setResult(null);
    setCopied(false);
  };

  if (result) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-brand-200 bg-brand-50 p-6 sm:p-8"
      >
        <span className="grid size-12 place-items-center rounded-xl bg-brand-800 text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-6"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>

        <h3 className="mt-4 text-xl font-bold text-ink">
          Klart – ditt e-postprogram öppnas
        </h3>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-soft">
          Förfrågan är förberedd i ditt e-postprogram. Granska den och tryck
          skicka. Om inget hände kan du öppna mejlet igen eller kopiera texten
          och skicka den till{' '}
          <a
            href={`mailto:${email}`}
            className="font-semibold text-brand-800 underline underline-offset-4"
          >
            {email}
          </a>
          .
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <a
            href={result.mailto}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-800"
          >
            Öppna e-post igen
          </a>
          <button
            type="button"
            onClick={copyRequest}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-900/20 bg-white px-5 py-3 text-sm font-bold text-ink transition hover:bg-brand-50"
          >
            {copied ? 'Kopierat!' : 'Kopiera förfrågan'}
          </button>
          <button
            type="button"
            onClick={startOver}
            className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-ink-soft transition hover:text-ink"
          >
            Ändra uppgifter
          </button>
        </div>

        <p className="mt-4 text-xs text-ink-soft">
          Går det inte att skicka? Ring oss på{' '}
          <a
            href={`tel:${phone.replace(/[^\d+]/g, '')}`}
            className="font-semibold text-brand-800 underline underline-offset-4"
          >
            {phone}
          </a>
          .
        </p>

        <details className="mt-6 rounded-xl border border-brand-900/10 bg-white p-4">
          <summary className="cursor-pointer text-sm font-semibold text-ink">
            Visa texten som skickas
          </summary>
          <textarea
            readOnly
            rows={9}
            value={result.text}
            className="mt-3 w-full resize-y rounded-lg border border-brand-900/15 bg-sand p-3 font-mono text-xs text-ink-soft"
            aria-label="Förfrågan som text"
          />
        </details>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {attempted && Object.keys(errors).length > 0 && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          Kontrollera de markerade fälten nedan.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-name"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Namn <span className="text-accent-700">*</span>
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => update('name', event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'booking-name-error' : undefined}
            className={inputClass(Boolean(errors.name))}
            placeholder="För- och efternamn"
          />
          {errors.name && (
            <p
              id="booking-name-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-email"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            E-post <span className="text-accent-700">*</span>
          </label>
          <input
            id="booking-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={fields.email}
            onChange={(event) => update('email', event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'booking-email-error' : undefined}
            className={inputClass(Boolean(errors.email))}
            placeholder="namn@exempel.se"
          />
          {errors.email && (
            <p
              id="booking-email-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-phone"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Telefon
          </label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={fields.phone}
            onChange={(event) => update('phone', event.target.value)}
            className={inputClass(false)}
            placeholder="070-000 00 00"
          />
        </div>

        <div>
          <label
            htmlFor="booking-tripType"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Typ av resa <span className="text-accent-700">*</span>
          </label>
          <select
            id="booking-tripType"
            name="tripType"
            value={fields.tripType}
            onChange={(event) => update('tripType', event.target.value)}
            aria-invalid={errors.tripType ? true : undefined}
            aria-describedby={
              errors.tripType ? 'booking-tripType-error' : undefined
            }
            className={inputClass(Boolean(errors.tripType))}
          >
            <option value="">Välj typ av resa</option>
            {tripTypes.map((trip) => (
              <option key={trip.id} value={trip.id}>
                {trip.title}
              </option>
            ))}
            <option value="annat">Annat / vet inte än</option>
          </select>
          {errors.tripType && (
            <p
              id="booking-tripType-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.tripType}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="booking-destination"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Vart vill ni åka? <span className="text-accent-700">*</span>
          </label>
          <input
            id="booking-destination"
            name="destination"
            type="text"
            value={fields.destination}
            onChange={(event) => update('destination', event.target.value)}
            aria-invalid={errors.destination ? true : undefined}
            aria-describedby={
              errors.destination ? 'booking-destination-error' : undefined
            }
            className={inputClass(Boolean(errors.destination))}
            placeholder="T.ex. Göteborg, Skansen eller Åre"
          />
          {errors.destination && (
            <p
              id="booking-destination-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.destination}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-date"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Önskat datum
          </label>
          <input
            id="booking-date"
            name="date"
            type="date"
            value={fields.date}
            onChange={(event) => update('date', event.target.value)}
            className={inputClass(false)}
          />
        </div>

        <div>
          <label
            htmlFor="booking-passengers"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Antal resenärer
          </label>
          <input
            id="booking-passengers"
            name="passengers"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            value={fields.passengers}
            onChange={(event) => update('passengers', event.target.value)}
            aria-invalid={errors.passengers ? true : undefined}
            aria-describedby={
              errors.passengers ? 'booking-passengers-error' : undefined
            }
            className={inputClass(Boolean(errors.passengers))}
            placeholder="T.ex. 45"
          />
          {errors.passengers && (
            <p
              id="booking-passengers-error"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.passengers}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="booking-message"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Berätta mer om resan
          </label>
          <textarea
            id="booking-message"
            name="message"
            rows={5}
            value={fields.message}
            onChange={(event) => update('message', event.target.value)}
            className={`${inputClass(false)} resize-y`}
            placeholder="Program, tider, särskilda behov eller annat vi bör känna till."
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-brand-900/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-ink-soft">
          Fälten markerade med <span className="text-accent-700">*</span> är
          obligatoriska. Vi använder uppgifterna enbart för att svara på din
          förfrågan.
        </p>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent-500 px-6 py-3.5 text-sm font-bold text-ink shadow-sm transition hover:bg-accent-400"
        >
          Skicka förfrågan
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </form>
  );
}
