import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Save, Upload, X } from 'lucide-react';
import { ProfileData } from '../types/portfolio';

interface ProfileEditorDrawerProps {
  isOpen: boolean;
  profile: ProfileData;
  onClose: () => void;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
}

export default function ProfileEditorDrawer({
  isOpen,
  profile,
  onClose,
  onSave,
  onReset,
}: ProfileEditorDrawerProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFieldChange = (field: keyof ProfileData, value: string) => {
    onSave({ ...profile, [field]: value });
  };

  const handlePortraitUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSave({ ...profile, portraitDataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#081322]/60 backdrop-blur-xs"
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="editor-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col bg-[#FCFBF8] dark:bg-[#0B192C] text-[#0B192C] dark:text-[#F5F2EA] border-l border-[#D4CEC0] dark:border-[#1E3452] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E4DFD4] dark:border-[#1E3452] px-6 py-5">
              <div>
                <h2 id="editor-title" className="font-serif text-2xl font-semibold">
                  Personalize Profile
                </h2>
                <p className="mt-0.5 text-xs text-[#4A596C] dark:text-[#9EB0C5]">
                  Changes save automatically in this browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close profile editor"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D4CEC0] dark:border-[#1E3452] text-[#3E4C5E] dark:text-[#B4C0CF] hover:text-[#0B192C] dark:hover:text-[#F5F2EA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {/* Portrait Upload */}
              <div className="flex items-center justify-between gap-4 border-b border-[#E4DFD4] dark:border-[#1E3452] pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="h-14 w-14 overflow-hidden border border-[#D4CEC0] dark:border-[#1E3452] bg-[#0B192C] flex items-center justify-center text-[#E5CFA0] font-serif text-lg shrink-0">
                    {profile.portraitDataUrl ? (
                      <img
                        src={profile.portraitDataUrl}
                        alt="Portrait preview"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      'KD'
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium">Official Portrait</p>
                    <p className="text-xs text-[#4A596C] dark:text-[#9EB0C5]">
                      Upload Professor Kavita Deshmukh&apos;s real photograph.
                    </p>
                  </div>
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePortraitUpload}
                  className="sr-only"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#0E6B6E] dark:border-[#D4B475] px-3 py-1.5 text-xs font-medium text-[#0E6B6E] dark:text-[#D4B475] hover:bg-[#0E6B6E] hover:text-white dark:hover:bg-[#D4B475] dark:hover:text-[#081322] transition-colors cursor-pointer shrink-0"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Upload
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5">
                    Institution Name
                  </label>
                  <input
                    type="text"
                    value={profile.institution}
                    onChange={(e) => handleFieldChange('institution', e.target.value)}
                    placeholder="e.g., Medical College & Teaching Hospital"
                    className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#0F2038] px-3.5 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5">
                    Academic Specialization / Subject
                  </label>
                  <input
                    type="text"
                    value={profile.specialization}
                    onChange={(e) => handleFieldChange('specialization', e.target.value)}
                    placeholder="e.g., Department of Medical Education"
                    className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#0F2038] px-3.5 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5">
                    Verified Educational Qualifications
                  </label>
                  <input
                    type="text"
                    value={profile.qualifications}
                    onChange={(e) => handleFieldChange('qualifications', e.target.value)}
                    placeholder="Add verified degrees"
                    className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#0F2038] px-3.5 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5">
                    Teaching Experience Summary
                  </label>
                  <input
                    type="text"
                    value={profile.teachingExperience}
                    onChange={(e) => handleFieldChange('teachingExperience', e.target.value)}
                    placeholder="e.g., Assistant / Associate / Professor"
                    className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#0F2038] px-3.5 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5">
                      Official Email
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="name@institution.edu"
                      className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#0F2038] px-3.5 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5">
                      Official Phone
                    </label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="+91 ..."
                      className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#0F2038] px-3.5 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    value={profile.linkedinUrl}
                    onChange={(e) => handleFieldChange('linkedinUrl', e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#0F2038] px-3.5 py-2.5 text-sm text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] mb-1.5">
                    Biography Lead Paragraph
                  </label>
                  <textarea
                    rows={4}
                    value={profile.bioParagraphs[0] || ''}
                    onChange={(e) => {
                      const next = [...profile.bioParagraphs];
                      next[0] = e.target.value;
                      onSave({ ...profile, bioParagraphs: next });
                    }}
                    className="w-full rounded-md border border-[#D4CEC0] dark:border-[#1E3452] bg-white dark:bg-[#0F2038] px-3.5 py-2.5 text-sm leading-relaxed text-[#0B192C] dark:text-[#F5F2EA] focus:border-[#0E6B6E] dark:focus:border-[#D4B475] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#E4DFD4] dark:border-[#1E3452] px-6 py-4">
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4CEC0] dark:border-[#1E3452] px-3.5 py-2 text-xs font-medium text-[#3E4C5E] dark:text-[#B4C0CF] hover:text-[#0B192C] dark:hover:text-[#F5F2EA] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0B192C] dark:bg-[#D4B475] px-5 py-2 text-xs font-medium text-[#F8F6F1] dark:text-[#081322] hover:bg-[#0E6B6E] dark:hover:bg-[#E5CFA0] transition-colors cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                Done
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
