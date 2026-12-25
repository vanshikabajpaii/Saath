import { sampleProfile } from '../data/profile'
import FormField, { inputClassName, textareaClassName } from '../components/ui/FormField'
import { Shield, Lock } from 'lucide-react'

export default function ProfilePage() {
  const medical = sampleProfile.optionalMedical

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
        Frontend prototype — not publicly searchable
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-navy">
        Emergency profile
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        This page shows how a consent-based profile could look later. There is
        no authentication yet, and nothing here is stored on a server. Access
        control has not been implemented.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-navy/10 bg-white p-6">
            <h2 className="text-base font-semibold text-navy">Identity</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <FormField id="fullName" label="Full name">
                <input id="fullName" className={inputClassName} defaultValue={sampleProfile.fullName} readOnly />
              </FormField>
              <FormField id="preferredName" label="Preferred name">
                <input
                  id="preferredName"
                  className={inputClassName}
                  defaultValue={sampleProfile.preferredName}
                  readOnly
                />
              </FormField>
              <FormField id="dob" label="Date of birth">
                <input id="dob" className={inputClassName} defaultValue={sampleProfile.dateOfBirth} readOnly />
              </FormField>
              <FormField id="city" label="City">
                <input id="city" className={inputClassName} defaultValue={sampleProfile.city} readOnly />
              </FormField>
            </div>
          </section>

          <section className="rounded-2xl border border-navy/10 bg-white p-6">
            <h2 className="text-base font-semibold text-navy">Emergency contact</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <FormField id="contactName" label="Contact name">
                <input
                  id="contactName"
                  className={inputClassName}
                  defaultValue={sampleProfile.emergencyContact.name}
                  readOnly
                />
              </FormField>
              <FormField id="relationship" label="Relationship">
                <input
                  id="relationship"
                  className={inputClassName}
                  defaultValue={sampleProfile.emergencyContact.relationship}
                  readOnly
                />
              </FormField>
              <FormField
                id="phone"
                label="Phone"
                hint="Placeholder number. Do not treat this as a real contact."
              >
                <input
                  id="phone"
                  className={`${inputClassName} sm:col-span-2`}
                  defaultValue={sampleProfile.emergencyContact.phone}
                  readOnly
                />
              </FormField>
            </div>
          </section>

          <section className="rounded-2xl border border-navy/10 bg-white p-6">
            <h2 className="text-base font-semibold text-navy">Optional medical information</h2>
            <p className="mt-1 text-sm text-muted">
              These fields are optional. They are self-reported sample values, not
              a medical record.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <FormField id="blood" label="Blood group (optional)">
                <input id="blood" className={inputClassName} defaultValue={medical.bloodGroup} readOnly />
              </FormField>
              <FormField id="allergies" label="Allergies (optional)">
                <input id="allergies" className={inputClassName} defaultValue={medical.allergies} readOnly />
              </FormField>
              <FormField id="meds" label="Medications (optional)">
                <input id="meds" className={inputClassName} defaultValue={medical.medications} readOnly />
              </FormField>
              <FormField id="conditions" label="Conditions (optional)">
                <input id="conditions" className={inputClassName} defaultValue={medical.conditions} readOnly />
              </FormField>
              <FormField id="notes" label="Notes (optional)">
                <textarea
                  id="notes"
                  className={`${textareaClassName} min-h-24 sm:col-span-2`}
                  defaultValue={medical.notes}
                  readOnly
                />
              </FormField>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl border border-navy/10 bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-light text-teal">
                <Lock className="h-4 w-4" />
              </span>
              <h2 className="text-base font-semibold text-navy">Consent and privacy</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">{sampleProfile.consent}</p>
            <p className="mt-3 text-xs text-muted">Last updated in this sample: {sampleProfile.lastUpdated}</p>
          </section>

          <section className="rounded-2xl bg-navy p-6 text-white">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <Shield className="h-4 w-4" />
              </span>
              <h2 className="text-base font-semibold">What could be shared</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Preview of fields that might appear inside an authorised incident
              room after consent. This is not live sharing.
            </p>
            <ul className="mt-4 space-y-2">
              {sampleProfile.sharePreview.map((item) => (
                <li key={item} className="rounded-xl bg-white/10 px-4 py-3 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
