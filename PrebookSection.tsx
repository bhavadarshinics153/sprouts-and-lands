import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Search,
  Ticket,
} from 'lucide-react';
import {
  findBookingById,
  saveBookingRecord,
  type PreBookingRecord,
  type PreBookingValidationErrors,
  type PreferredPlatform,
} from '../utils/booking';

const PLATFORMS: PreferredPlatform[] = ['Steam', 'Epic Games Store'];

export function PrebookSection() {
  // Registration form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState<string>('Steam');
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<PreBookingValidationErrors>({});
  const [createdRecord, setCreatedRecord] = useState<PreBookingRecord | null>(
    null
  );
  const [copiedId, setCopiedId] = useState(false);
  const submittingRef = useRef(false);

  // Retrieve booking state
  const [lookupInput, setLookupInput] = useState('');
  const [lookupResult, setLookupResult] = useState<PreBookingRecord | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;

    try {
      const outcome = saveBookingRecord({
        fullName,
        email,
        platform,
        confirmed,
      });

      if (!outcome.ok) {
        setErrors(outcome.errors);
        return;
      }

      setErrors({});
      setCreatedRecord(outcome.record);
      setCopiedId(false);
      // Pre-fill lookup input with their new booking ID for convenience without forcing it
      setLookupError(null);
    } finally {
      submittingRef.current = false;
    }
  };

  const handleCopyBookingId = async () => {
    if (!createdRecord) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(createdRecord.bookingId);
      } else {
        const temp = document.createElement('textarea');
        temp.value = createdRecord.bookingId;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2500);
    } catch {
      setCopiedId(false);
    }
  };

  const handleStartNewBooking = () => {
    setCreatedRecord(null);
    setFullName('');
    setEmail('');
    setPlatform('Steam');
    setConfirmed(false);
    setErrors({});
    setCopiedId(false);
  };

  const handleRetrieve = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const res = findBookingById(lookupInput);
    if (!res.found) {
      setLookupResult(null);
      setLookupError(res.error);
      return;
    }
    setLookupError(null);
    setLookupResult(res.record);
  };

  return (
    <section
      id="prebook"
      className="py-16 sm:py-20 bg-[#f6f2df] border-y-2 border-[#dcb98a]/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-pixel text-sm font-semibold text-[#67835c] tracking-wide">
            Free Launch Registration
          </p>
          <h2
            className="mt-2 font-pixel font-bold text-[#353738]"
            style={{
              fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
              textWrap: 'balance',
            }}
          >
            Pre-Book Sprouts and Lands
          </h2>
          <p className="mt-3 font-serif-body text-base text-[#474a4b]">
            Reserve your spot for the free-to-play launch on 24 February 2027.
            Your confirmation ID is saved right in your browser so you can
            look it up anytime.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Registration Card or Confirmation Screen */}
          <div className="lg:col-span-7 pixel-card rounded-xl p-6 sm:p-8 bg-[#faf7eb]">
            {createdRecord ? (
              <div
                data-testid="booking-success-screen"
                aria-live="polite"
                className="space-y-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-8 w-8 text-[#67835c] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-pixel text-2xl font-bold text-[#353738]">
                      Free Pre-Booking Confirmed
                    </h3>
                    <p className="mt-1 font-serif-body text-sm sm:text-base text-[#474a4b]">
                      Your registration for Sprouts and Lands has been recorded
                      locally in this browser. Keep your Booking ID handy to
                      retrieve your details anytime.
                    </p>
                  </div>
                </div>

                {/* Generated Booking ID Highlight */}
                <div className="rounded-lg border-2 border-[#67835c] bg-[#dff0bb]/45 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="font-pixel text-xs font-semibold text-[#566560]">
                      Your Unique Booking ID
                    </span>
                    <p
                      data-testid="generated-booking-id"
                      className="mt-1 font-mono-num text-2xl font-bold tracking-wider text-[#353738]"
                    >
                      {createdRecord.bookingId}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyBookingId}
                    className="pixel-btn-secondary inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 font-pixel text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedId ? (
                      <>
                        <Check className="h-4 w-4 text-[#67835c]" aria-hidden="true" />
                        <span>Copied ID</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Booking ID</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Submitted Summary */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-lg border border-[#dcb98a] bg-[#f6f2df] p-4 sm:p-5">
                  <div>
                    <dt className="font-pixel text-xs text-[#645552]">Full Name</dt>
                    <dd className="mt-0.5 font-serif-body text-base font-semibold text-[#353738]">
                      {createdRecord.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-xs text-[#645552]">
                      Email Address
                    </dt>
                    <dd className="mt-0.5 font-serif-body text-base font-semibold text-[#353738] break-all">
                      {createdRecord.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-xs text-[#645552]">
                      Preferred Platform
                    </dt>
                    <dd className="mt-0.5 font-serif-body text-base font-semibold text-[#353738]">
                      {createdRecord.platform}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-pixel text-xs text-[#645552]">
                      Edition & Price
                    </dt>
                    <dd className="mt-0.5 font-serif-body text-base font-semibold text-[#566560]">
                      Free-to-Play Launch Pass
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setLookupInput(createdRecord.bookingId);
                      const found = findBookingById(createdRecord.bookingId);
                      if (found.found) {
                        setLookupError(null);
                        setLookupResult(found.record);
                      }
                    }}
                    className="font-pixel text-sm font-semibold text-[#566560] underline underline-offset-4 hover:text-[#353738] cursor-pointer"
                  >
                    Test in Retrieve My Booking
                  </button>

                  <button
                    type="button"
                    onClick={handleStartNewBooking}
                    className="pixel-btn-primary rounded-md px-5 py-2.5 font-pixel text-sm font-semibold cursor-pointer"
                  >
                    Register Another Player
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between gap-4 border-b border-[#dcb98a]/70 pb-4">
                  <div>
                    <h3 className="font-pixel text-xl sm:text-2xl font-bold text-[#353738]">
                      Free Pre-Booking Registration
                    </h3>
                    <p className="font-serif-body text-sm text-[#645552]">
                      No payment required · Free on Steam & Epic Games Store
                    </p>
                  </div>
                  <Ticket className="h-7 w-7 text-[#67835c] shrink-0" aria-hidden="true" />
                </div>

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="prebook-name"
                    className="block font-pixel text-sm font-semibold text-[#353738]"
                  >
                    Full Name <span className="text-[#a35b70]">*</span>
                  </label>
                  <input
                    id="prebook-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'prebook-name-error' : undefined}
                    className="mt-1.5 w-full rounded-md border-2 border-[#8c7369] bg-white px-3.5 py-2.5 font-serif-body text-base text-[#353738] placeholder:text-[#818b83] focus:border-[#67835c] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p
                      id="prebook-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 font-serif-body text-sm text-[#a35b70]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="prebook-email"
                    className="block font-pixel text-sm font-semibold text-[#353738]"
                  >
                    Email Address <span className="text-[#a35b70]">*</span>
                  </label>
                  <input
                    id="prebook-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'prebook-email-error' : undefined}
                    className="mt-1.5 w-full rounded-md border-2 border-[#8c7369] bg-white px-3.5 py-2.5 font-serif-body text-base text-[#353738] placeholder:text-[#818b83] focus:border-[#67835c] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="prebook-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 font-serif-body text-sm text-[#a35b70]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Platform */}
                <fieldset>
                  <legend className="block font-pixel text-sm font-semibold text-[#353738]">
                    Preferred Platform <span className="text-[#a35b70]">*</span>
                  </legend>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PLATFORMS.map((option) => {
                      const active = platform === option;
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-3 rounded-md border-2 px-4 py-3 cursor-pointer transition-colors ${
                            active
                              ? 'border-[#353738] bg-[#dff0bb]/55 font-semibold'
                              : 'border-[#c49a6c] bg-[#f6f2df] hover:bg-[#f3e5c2]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="platform"
                            value={option}
                            checked={active}
                            onChange={(e) => {
                              setPlatform(e.target.value);
                              if (errors.platform) {
                                setErrors((prev) => ({
                                  ...prev,
                                  platform: undefined,
                                }));
                              }
                            }}
                            className="h-4 w-4 accent-[#67835c]"
                          />
                          <span className="font-pixel text-base text-[#353738]">
                            {option}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.platform && (
                    <p
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 font-serif-body text-sm text-[#a35b70]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.platform}</span>
                    </p>
                  )}
                </fieldset>

                {/* Confirmation Checkbox */}
                <div>
                  <label
                    htmlFor="prebook-confirm"
                    className="flex items-start gap-3 rounded-md border border-[#dcb98a] bg-[#f6f2df] p-3.5 cursor-pointer"
                  >
                    <input
                      id="prebook-confirm"
                      name="confirmed"
                      type="checkbox"
                      checked={confirmed}
                      onChange={(e) => {
                        setConfirmed(e.target.checked);
                        if (errors.confirmed) {
                          setErrors((prev) => ({ ...prev, confirmed: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.confirmed)}
                      aria-describedby={
                        errors.confirmed ? 'prebook-confirm-error' : undefined
                      }
                      className="mt-1 h-4 w-4 shrink-0 accent-[#67835c]"
                    />
                    <span className="font-serif-body text-sm text-[#474a4b]">
                      I confirm my free pre-booking for{' '}
                      <strong className="text-[#353738]">Sprouts and Lands</strong>{' '}
                      (no purchase or payment required) and understand my reference
                      ID will be stored locally in this browser.
                    </span>
                  </label>
                  {errors.confirmed && (
                    <p
                      id="prebook-confirm-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 font-serif-body text-sm text-[#a35b70]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.confirmed}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="pixel-btn-primary w-full rounded-md px-6 py-3.5 font-pixel text-base font-bold tracking-wide cursor-pointer"
                >
                  CONFIRM FREE PRE-BOOKING
                </button>
              </form>
            )}
          </div>

          {/* Right: Retrieve My Booking Card */}
          <div className="lg:col-span-5 pixel-card rounded-xl p-6 sm:p-8 bg-[#faf7eb]">
            <h3 className="font-pixel text-xl sm:text-2xl font-bold text-[#353738]">
              Retrieve My Booking
            </h3>
            <p className="mt-1.5 font-serif-body text-sm sm:text-base text-[#474a4b]">
              Already pre-booked on this browser? Enter your Booking ID to
              verify your saved reservation details.
            </p>

            <form noValidate onSubmit={handleRetrieve} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="retrieve-booking-id"
                  className="block font-pixel text-sm font-semibold text-[#353738]"
                >
                  Booking ID
                </label>
                <div className="mt-1.5 flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="retrieve-booking-id"
                    name="bookingId"
                    type="text"
                    value={lookupInput}
                    onChange={(e) => {
                      setLookupInput(e.target.value);
                      if (lookupError) setLookupError(null);
                    }}
                    placeholder="e.g. SAL-A1B2-C3D4"
                    className="flex-1 rounded-md border-2 border-[#8c7369] bg-white px-3.5 py-2.5 font-mono-num text-sm text-[#353738] placeholder:text-[#818b83] focus:border-[#67835c] focus:outline-none uppercase"
                  />
                  <button
                    type="submit"
                    className="pixel-btn-secondary inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 font-pixel text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                    <span>Find Booking</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Retrieval Error */}
            {lookupError && (
              <div
                role="alert"
                data-testid="retrieve-error"
                className="mt-5 flex items-start gap-2.5 rounded-lg border-2 border-[#a35b70]/70 bg-[#f9ecee] p-4 text-sm text-[#713970]"
              >
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-serif-body">{lookupError}</p>
              </div>
            )}

            {/* Retrieved Record */}
            {lookupResult && (
              <div
                data-testid="retrieved-booking-card"
                aria-live="polite"
                className="mt-5 rounded-lg border-2 border-[#67835c] bg-[#f6f2df] p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#dcb98a] pb-2">
                  <span className="font-pixel text-sm font-bold text-[#566560]">
                    Booking Found
                  </span>
                  <span className="font-mono-num text-sm font-bold text-[#353738]">
                    {lookupResult.bookingId}
                  </span>
                </div>

                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#645552]">Player Name</dt>
                    <dd className="font-semibold text-[#353738] text-right">
                      {lookupResult.fullName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#645552]">Email</dt>
                    <dd className="font-semibold text-[#353738] text-right break-all">
                      {lookupResult.email}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#645552]">Platform</dt>
                    <dd className="font-semibold text-[#353738] text-right">
                      {lookupResult.platform}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#645552]">Recorded</dt>
                    <dd className="font-mono-num text-xs text-[#474a4b] text-right">
                      {new Date(lookupResult.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
