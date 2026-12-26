import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CalendarCheck, Trash2 } from 'lucide-react';
import data from '../../data/data.json';
import { TIME_SLOTS } from '../../constants/site.js';
import { APPOINTMENT_FORM_ID, consumeScrollToForm } from '../../utils/booking.js';
import { clearBookingDraft, loadBookingDraft, saveBookingDraft } from '../../utils/bookingDraft.js';
import { rules, todayISO } from '../../utils/validation.js';
import { clinic, whatsappLink } from '../../utils/whatsapp.js';
import { WhatsAppIcon } from '../common/icons.jsx';

const inputCls = 'min-h-12 w-full text-base rounded-2xl border border-borderblue bg-white px-4 py-3 font-semibold text-heading placeholder:font-normal placeholder:text-muted';
const labelCls = 'mb-1.5 block text-sm font-extrabold text-heading';
const errorCls = 'mt-1.5 text-sm font-bold text-red-600';

export default function AppointmentForm() {
  const [preview, setPreview] = useState('');
  const [hasDraft, setHasDraft] = useState(false);
  const {
    register, handleSubmit, watch, setValue, getValues, reset,
    formState: { errors },
  } = useForm({
    defaultValues: { name: '', phone: '', service: '', doctor: '', date: '', time: '', message: '' },
  });


  // If a Book button sent us here from another page, land on the form.
  useEffect(() => consumeScrollToForm(), []);

  // Restore safe draft (name/phone/service only), then let card preselection win.
  useEffect(() => {
    const draft = loadBookingDraft();
    if (draft && (draft.name || draft.phone || draft.service)) {
      if (draft.name) setValue('name', draft.name);
      if (draft.phone) setValue('phone', draft.phone);
      if (draft.service) setValue('service', draft.service);
      setHasDraft(true);
    }
    const applyPreselect = () => {
      const service = sessionStorage.getItem('azan-service');
      const doctor = sessionStorage.getItem('azan-doctor');
      if (service) setValue('service', service);
      if (doctor) setValue('doctor', doctor);
      if (!doctor && sessionStorage.getItem('azan-general-booking')) setValue('doctor', '');
    };
    applyPreselect();
    window.addEventListener('azan-preselect', applyPreselect);
    return () => window.removeEventListener('azan-preselect', applyPreselect);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the safe draft updated as the visitor types.
  useEffect(() => {
    const sub = watch((values) => {
      saveBookingDraft({ name: values.name, phone: values.phone, service: values.service });
      if (values.name || values.phone || values.service) setHasDraft(true);
    });
    return () => sub.unsubscribe();
  }, [watch]);

  const buildMessage = (v) => [
    `Hello ${clinic.fullName}, I would like to request an appointment.`,
    '',
    `Patient Name: ${v.name}`,
    `Phone: ${v.phone}`,
    `Service: ${v.service}`,
    `Preferred Doctor: ${v.doctor}`,
    `Preferred Date: ${v.date}`,
    `Preferred Time: ${v.time}`,
    v.message ? `Message: ${v.message}` : null,
  ].filter(Boolean).join('\n');

  const onSubmit = (values) => {
    const message = buildMessage(values);
    setPreview(message);
    clearBookingDraft();
    setHasDraft(false);
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
  };

  const removeSaved = () => {
    clearBookingDraft();
    setHasDraft(false);
    reset({ ...getValues(), name: '', phone: '', service: '' });
  };

  return (
    <form id={APPOINTMENT_FORM_ID} onSubmit={handleSubmit(onSubmit)} noValidate className="scroll-mb-28 scroll-mt-24 rounded-3xl border border-borderblue bg-white p-4 shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className={labelCls}>Patient Name *</label>
          <input id="bk-name" autoComplete="name" placeholder="Your full name" className={inputCls} {...register('name', rules.name)} />
          {errors.name && <p className={errorCls}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="bk-phone" className={labelCls}>Phone Number *</label>
          <input id="bk-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" className={inputCls} {...register('phone', rules.phone)} />
          {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
        </div>
        <div>
          <label htmlFor="bk-service" className={labelCls}>Service *</label>
          <select id="bk-service" className={inputCls} {...register('service', rules.service)}>
            <option value="">Select a service</option>
            {[...new Set([...data.services.map((s) => s.name), ...data.allServices])].map((name) => <option key={name} value={name}>{name}</option>)}
            <option value="Other / Not sure">Other / Not sure</option>
          </select>
          {errors.service && <p className={errorCls}>{errors.service.message}</p>}
        </div>
        <div>
          <label htmlFor="bk-doctor" className={labelCls}>Preferred Doctor *</label>
          <select id="bk-doctor" className={inputCls} {...register('doctor', rules.doctor)}>
            <option value="">Select a doctor</option>
            {data.doctors.filter((d) => d.bookable).map((d) => <option key={d.slug} value={d.name}>{d.name} — {d.role}</option>)}
            <option value="No preference">No preference</option>
          </select>
          {errors.doctor && <p className={errorCls}>{errors.doctor.message}</p>}
        </div>
        <div>
          <label htmlFor="bk-date" className={labelCls}>Preferred Date *</label>
          <input id="bk-date" type="date" min={todayISO()} className={inputCls} {...register('date', rules.date)} />
          {errors.date && <p className={errorCls}>{errors.date.message}</p>}
        </div>
        <div>
          <label htmlFor="bk-time" className={labelCls}>Preferred Time *</label>
          <select id="bk-time" className={inputCls} {...register('time', rules.time)}>
            <option value="">Select a time</option>
            {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.time && <p className={errorCls}>{errors.time.message}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="bk-message" className={labelCls}>Message (optional)</label>
          <textarea id="bk-message" rows="3" placeholder="Anything the clinic should know?" className={inputCls} {...register('message')} />
        </div>
      </div>


      <button type="submit"
        className="btn-whatsapp mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-center text-[15px] font-extrabold leading-snug text-white shadow-card sm:px-6 sm:text-base">
        <WhatsAppIcon className="h-6 w-6" />Send Appointment Request on WhatsApp
      </button>
      <p className="mt-3 flex items-center justify-center gap-2 text-center text-sm font-semibold text-muted">
        <CalendarCheck className="h-4 w-4 shrink-0" />
        This opens WhatsApp with your request ready to send to {clinic.whatsappDisplay}. The clinic confirms your serial.
      </p>

      <div className="mt-4 rounded-2xl bg-softbg px-4 py-3 text-sm">
        <p className="font-semibold text-muted">
          Privacy: only your name, phone and selected service are saved on this device for 7 days so you do not
          have to type them again. Your message, date and time are never saved.
        </p>
        {hasDraft && (
          <button type="button" onClick={removeSaved}
            className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 font-extrabold text-red-600 shadow-card">
            <Trash2 className="h-4 w-4" />Remove saved info
          </button>
        )}
      </div>

      {preview && (
        <div className="mt-5 rounded-2xl border border-borderblue bg-lightblue px-4 py-3">
          <p className="text-sm font-extrabold text-heading">Your WhatsApp message preview</p>
          <pre className="mt-2 whitespace-pre-wrap font-body text-sm text-body">{preview}</pre>
        </div>
      )}
    </form>
  );
}
