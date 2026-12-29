import { useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, PencilLine, Send } from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface ContactSectionProps {
  profile: ProfileData;
  onOpenEditor: () => void;
}

export default function ContactSection({ profile, onOpenEditor }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const hasEmail = Boolean(profile.email.trim());
  const hasPhone = Boolean(profile.phone.trim());
  const hasLinkedin = Boolean(profile.linkedinUrl.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 border-b border-[#E4DFD4] dark:border-[#1E3452]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Verified Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#0E6B6E] dark:text-[#2CA6A4]">
              Contact &amp; Professional Connect
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-tight text-[#0B192C] dark:text-[#F5F2EA]">
              Connect With {profile.fullName}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4A596C] dark:text-[#A9B8CA]">
              For academic inquiries, speaking invitations, collaborative research discussions, or
              student mentorship correspondence, please use the official channels listed below.
            </p>

            <dl className="mt-8 divide-y divide-[#D4CEC0] dark:divide-[#1E3452] border-y border-[#D4CEC0] dark:border-[#1E3452]">
              <div className="py-4">
                <dt className="text-xs font-medium tracking-wider uppercase text-[#4A596C] dark:text-[#9EB0C5]">
                  Designation
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#0B192C] dark:text-[#F5F2EA]">
                  Professor
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium tracking-wider uppercase text-[#4A596C] dark:text-[#9EB0C5]">
                  Institution
                </dt>
                <dd className="mt-1 text-sm text-[#0B192C] dark:text-[#F5F2EA]">
                  {profile.institution}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium tracking-wider uppercase text-[#4A596C] dark:text-[#9EB0C5]">
                  Official Email
                </dt>
                <dd className="mt-1 text-sm text-[#0B192C] dark:text-[#F5F2EA]">
                  {hasEmail ? (
                    <a
                      href={`mailto:${profile.email.trim()}`}
                      className="text-[#0E6B6E] dark:text-[#D4B475] hover:underline"
                    >
                      {profile.email.trim()}
                    </a>
                  ) : (
                    <span className="italic text-[#6B7A8D] dark:text-[#8496AB]">
                      [Insert verified official email]
                    </span>
                  )}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium tracking-wider uppercase text-[#4A596C] dark:text-[#9EB0C5]">
                  Contact Number
                </dt>
                <dd className="mt-1 text-sm tabular-nums text-[#0B192C] dark:text-[#F5F2EA]">
                  {hasPhone ? (
                    <a
                      href={`tel:${profile.phone.trim()}`}
                      className="hover:text-[#0E6B6E] dark:hover:text-[#D4B475]"
                    >
                      {profile.phone.trim()}
                    </a>
                  ) : (
                    <span className="italic text-[#6B7A8D] dark:text-[#8496AB]">
                      [Insert official contact number]
                    </span>
                  )}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium tracking-wider uppercase text-[#4A596C] dark:text-[#9EB0C5]">
                  Professional Profile
                </dt>
                <dd className="mt-1 text-sm text-[#0B192C] dark:text-[#F5F2EA]">
                  {hasLinkedin ? (
                    <a
                      href={profile.linkedinUrl.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#0E6B6E] dark:text-[#D4B475] hover:underline"
                    >
                      LinkedIn Profile
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="italic text-[#6B7A8D] dark:text-[#8496AB]">
                      [Insert verified LinkedIn URL]
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {hasEmail ? (
                <a
                  href={`mailto:${profile.email.trim()}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B192C] dark:bg-[#D4B475] px-5 py-2.5 text-xs font-medium text-[#F8F6F1] dark:text-[#081322] hover:bg-[#0E6B6E] dark:hover:bg-[#E5CFA0] transition-colors whitespace-nowrap"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send Email
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenEditor}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B192C] dark:bg-[#D4B475] px-5 py-2.5 text-xs font-medium text-[#F8F6F1] dark:text-[#081322] hover:bg-[#0E6B6E] dark:hover:bg-[#E5CFA0] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <PencilLine className="h-3.5 w-3.5" />
                  Add Verified Contact Info
                </button>
              )}

              {hasLinkedin && (
                <a
                  href={profile.linkedinUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#0B192C]/30 dark:border-[#D4B475]/45 px-5 py-2.5 text-xs font-medium text-[#0B192C] dark:text-[#F5F2EA] hover:border-[#0E6B6E] hover:text-[#0E6B6E] dark:hover:border-[#D4B475] dark:hover:text-[#D4B475] transition-colors whitespace-nowrap"
                >
                  LinkedIn
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-[#FCFBF8] dark:bg-[#0F2038] p-7 sm:p-10">
              <h3 className="font-serif text-3xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
                Send an Academic Inquiry
              </h3>
              <p className="mt-2 text-sm text-[#4A596C] dark:text-[#9EB0C5]">
                Complete the form below to compose a message for Professor Kavita Deshmukh.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-md border border-[#0E6B6E]/35 dark:border-[#2CA6A4]/40 bg-[#0E6B6E]/5 dark:bg-[#2CA6A4]/10 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#0E6B6E] dark:text-[#2CA6A4] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-serif text-2xl font-semibold text-[#0B192C] dark:text-[#F5F2EA]">
                        Message Prepared
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#3E4C5E] dark:text-[#CBD5E1]">
                        Thank you, <span className="font-medium">{name}</span>. Your inquiry has been
                        validated locally.{' '}
                        {hasEmail
                          ? 'You can also dispatch it directly via your email client below.'
                          : 'Add a verified official email in Edit Profile to enable direct email dispatch.'}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        {hasEmail && (
                          <a
                            href={`mailto:${profile.email.trim()}?subject=${encodeURIComponent(
                              subject || `Academic Inquiry from ${name}`
                            )}&body=${encodeURIComponent(
                              `${message}\n\n— ${name} (${email})`
                            )}`}
                            className="inline-flex items-center gap-2 rounded-md bg-[#0E6B6E] px-4 py-2 text-xs font-medium text-white hover:bg-[#0A5356] transition-colors"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Open in Email Client
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={resetForm}
                          className="rounded-md border border-[#D4CEC0] dark:border-[#1E3452] px-4 py-2 text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] hover:text-[#0B192C] dark:hover:text-[#F5F2EA] cursor-pointer"
                        >
                          Write Another Message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#081322] px-3.5 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#081322] px-3.5 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Academic collaboration, workshop, mentorship..."
                      className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#081322] px-3.5 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details of your academic inquiry..."
                      className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#081322] px-3.5 py-2.5 text-sm leading-relaxed text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#8B2635] dark:text-[#F29CA3]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-[#0B192C] dark:bg-[#D4B475] px-6 py-3 text-sm font-medium text-[#F8F6F1] dark:text-[#081322] transition-colors hover:bg-[#0E6B6E] dark:hover:bg-[#E5CFA0] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
