import { AnimatePresence, motion } from 'framer-motion';
import { useState, type FormEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { couple } from '../data/content';
import { submitRsvp } from '../lib/api';
import { ease, fadeUp, stagger } from '../lib/motion';
import type { RsvpPayload } from '../types/rsvp';
import { SectionHeading } from './SectionHeading';

const MAX_PARTY = 4;

// Spring used for the party-size counter so it glides rather than snaps
const countSpring = { type: 'spring', stiffness: 220, damping: 26, mass: 0.9 } as const;

// `dir` is +1 when counting up (new number rises from below), -1 when counting down
const countVariants = {
  enter: (dir: number) => ({ y: dir * 22, opacity: 0, filter: 'blur(4px)' }),
  center: { y: 0, opacity: 1, filter: 'blur(0px)' },
  exit: (dir: number) => ({ y: dir * -22, opacity: 0, filter: 'blur(4px)' }),
};

interface FormState {
  fullName: string;
  email: string;
  attending: boolean | null;
  guestCount: number;
  guestNames: string;
  dietaryRestrictions: string;
  songRequest: string;
  message: string;
}

const initialState: FormState = {
  fullName: '',
  email: '',
  attending: null,
  guestCount: 1,
  guestNames: '',
  dietaryRestrictions: '',
  songRequest: '',
  message: '',
};

type Errors = Partial<Record<'fullName' | 'email' | 'attending', string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.fullName.trim()) errors.fullName = 'Please enter your name';
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Please enter a valid email';
  if (form.attending === null) errors.attending = 'Please let us know if you can make it';
  return errors;
}

export function RsvpForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');
  const [countDir, setCountDir] = useState(1);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const changeGuests = (delta: 1 | -1) => {
    const next = Math.min(MAX_PARTY, Math.max(1, form.guestCount + delta));
    if (next === form.guestCount) return;
    setCountDir(delta);
    update('guestCount', next);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    const payload: RsvpPayload = {
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      attending: form.attending!,
      guestCount: form.attending ? form.guestCount : 0,
      guestNames: form.attending ? form.guestNames.trim() || undefined : undefined,
      dietaryRestrictions: form.attending ? form.dietaryRestrictions.trim() || undefined : undefined,
      songRequest: form.attending ? form.songRequest.trim() || undefined : undefined,
      message: form.message.trim() || undefined,
    };

    setStatus('submitting');
    try {
      await submitRsvp(payload);
      navigate('/thank-you', { state: { name: payload.fullName, attending: payload.attending } });
    } catch (err) {
      setStatus('error');
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  };

  return (
    <section className="section rsvp" id="rsvp">
      <SectionHeading eyebrow="Kindly Respond" title="RSVP" subtitle={`Please reply by ${couple.rsvpBy}`} />

      <motion.form
        className="rsvp__card"
        onSubmit={handleSubmit}
        noValidate
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="rsvp__row">
          <Field label="Full name" error={errors.fullName}>
            <input
              type="text"
              autoComplete="name"
              value={form.fullName}
              onChange={(e) => update('fullName', e.target.value)}
              aria-invalid={!!errors.fullName}
            />
          </Field>
          <Field label="Email" error={errors.email}>
            <input
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              aria-invalid={!!errors.email}
            />
          </Field>
        </div>

        <motion.fieldset className="field" variants={fadeUp}>
          <legend className="field__label">Will you join us?</legend>
          <div className="choice" role="radiogroup">
            {[
              { value: true, label: 'Joyfully accepts' },
              { value: false, label: 'Regretfully declines' },
            ].map((opt) => {
              const selected = form.attending === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`choice__option ${selected ? 'is-selected' : ''}`}
                  onClick={() => update('attending', opt.value)}
                >
                  {selected && (
                    <motion.span className="choice__pill" layoutId="choice-pill" transition={{ duration: 0.6, ease }} />
                  )}
                  <span className="choice__label">{opt.label}</span>
                </button>
              );
            })}
          </div>
          <FieldError message={errors.attending} />
        </motion.fieldset>

        <AnimatePresence initial={false}>
          {form.attending && (
            <motion.div
              key="attending-details"
              className="rsvp__reveal"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <div className="rsvp__reveal-inner">
                <div className="field">
                  <span className="field__label">Number in your party</span>
                  <div className="stepper">
                    <motion.button
                      type="button"
                      aria-label="Fewer guests"
                      onClick={() => changeGuests(-1)}
                      disabled={form.guestCount <= 1}
                      whileTap={{ scale: 0.88 }}
                      transition={countSpring}
                    >
                      −
                    </motion.button>
                    <span className="stepper__value" aria-live="polite">
                      <AnimatePresence initial={false} custom={countDir}>
                        <motion.output
                          key={form.guestCount}
                          custom={countDir}
                          variants={countVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ y: countSpring, opacity: { duration: 0.35 }, filter: { duration: 0.35 } }}
                        >
                          {form.guestCount}
                        </motion.output>
                      </AnimatePresence>
                    </span>
                    <motion.button
                      type="button"
                      aria-label="More guests"
                      onClick={() => changeGuests(1)}
                      disabled={form.guestCount >= MAX_PARTY}
                      whileTap={{ scale: 0.88 }}
                      transition={countSpring}
                    >
                      +
                    </motion.button>
                  </div>
                  <span className="field__hint">Up to {MAX_PARTY}, including you</span>
                </div>

                <AnimatePresence initial={false}>
                  {form.guestCount > 1 && (
                    <motion.div
                      key="guest-names"
                      className="rsvp__reveal"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease }}
                    >
                      <label className="field">
                        <span className="field__label">Names of your guests</span>
                        <input
                          type="text"
                          value={form.guestNames}
                          onChange={(e) => update('guestNames', e.target.value)}
                        />
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>

                <label className="field">
                  <span className="field__label">Dietary restrictions</span>
                  <input
                    type="text"
                    placeholder="Allergies, vegetarian, etc."
                    value={form.dietaryRestrictions}
                    onChange={(e) => update('dietaryRestrictions', e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field__label">Song request (optional)</span>
                  <input
                    type="text"
                    placeholder="What gets you on the dance floor?"
                    value={form.songRequest}
                    onChange={(e) => update('songRequest', e.target.value)}
                  />
                </label>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Field label="A note for the couple (optional)">
          <textarea rows={3} value={form.message} onChange={(e) => update('message', e.target.value)} />
        </Field>

        <motion.div className="rsvp__submit" variants={fadeUp}>
          <button className="btn btn--solid btn--wide" type="submit" disabled={status === 'submitting'}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={status === 'submitting' ? 'sending' : 'send'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {status === 'submitting' ? 'Sending…' : 'Send RSVP'}
              </motion.span>
            </AnimatePresence>
          </button>
          <FieldError message={status === 'error' ? submitError : undefined} />
        </motion.div>
      </motion.form>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <motion.label className="field" variants={fadeUp}>
      <span className="field__label">{label}</span>
      {children}
      <FieldError message={error} />
    </motion.label>
  );
}

function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.span
          className="field__error"
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          {message}
        </motion.span>
      )}
    </AnimatePresence>
  );
}
